import {
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { Post } from './entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { User } from '../users/entities/user.entity';
import { Category } from './entities/category.entity';
import { Tag } from './entities/tag.entity';
import { UpdatePostDto } from './dto/update-post.dto';
import { UserRole } from 'src/users/entities/user-role.enum';

@Injectable()
export class PostsService {
  private readonly logger = new Logger(PostsService.name);

  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    private entityManager: EntityManager,
  ) {}

  async create(createPostDto: CreatePostDto, user: User): Promise<Post> {
    const { title, content, categories, tags } = createPostDto;

    return this.entityManager.transaction(
      async (transactionalEntityManager) => {
        const post = new Post();
        post.title = title;
        post.content = content;
        post.author = user;

        if (categories) {
          post.categories = await Promise.all(
            categories.map((name) =>
              this.getOrCreateCategory(name, transactionalEntityManager),
            ),
          );
        }
        if (tags) {
          post.tags = await Promise.all(
            tags.map((name) =>
              this.getOrCreateTag(name, transactionalEntityManager),
            ),
          );
        }

        const savedPost = await transactionalEntityManager.save(post);
        return savedPost;
      },
    );
  }

  private async getOrCreateCategory(
    name: string,
    manager: EntityManager,
  ): Promise<Category> {
    let category = await manager.findOne(Category, { where: { name } });
    if (!category) {
      category = manager.create(Category, { name });
      await manager.save(category);
    }
    return category;
  }

  private async getOrCreateTag(
    name: string,
    manager: EntityManager,
  ): Promise<Tag> {
    let tag = await manager.findOne(Tag, { where: { name } });
    if (!tag) {
      tag = manager.create(Tag, { name });
      await manager.save(tag);
    }
    return tag;
  }

  findAll(): Promise<Post[]> {
    return this.postsRepository.find({
      relations: ['author', 'categories', 'tags'],
    });
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['author', 'categories', 'tags'],
    });

    if (!post) {
      throw new NotFoundException(`Post with ID "${id}" not found.`);
    }

    return post;
  }

  async update(
    id: number,
    updatePostDto: UpdatePostDto,
    user: User,
  ): Promise<Post> {
    const post = await this.findOne(id);

    const isAuthor = post.author_id === user.id;
    const isAdmin = user.roles.includes(UserRole.ADMIN);

    if (!isAuthor && !isAdmin) {
      throw new ForbiddenException(
        'You are not authorized to update this post.',
      );
    }

    const { categories, tags, ...postData } = updatePostDto;
    Object.assign(post, postData);

    if (categories) {
      post.categories = await Promise.all(
        categories.map((name) =>
          this.getOrCreateCategory(name, this.postsRepository.manager),
        ),
      );
    }
    if (tags) {
      post.tags = await Promise.all(
        tags.map((name) =>
          this.getOrCreateTag(name, this.postsRepository.manager),
        ),
      );
    }

    return this.postsRepository.save(post);
  }

  async remove(id: number, user: User): Promise<void> {
    const post = await this.findOne(id);
    const isAuthor = post.author_id === user.id;
    const isAdmin = user.roles.includes(UserRole.ADMIN);

    if (!isAuthor && !isAdmin) {
      throw new ForbiddenException(
        'You are not authorized to delete this post.',
      );
    }

    const result = await this.postsRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Post with ID "${id}" not found.`);
    }
  }
}
