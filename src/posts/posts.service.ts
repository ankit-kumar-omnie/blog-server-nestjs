import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Post, PostDocument } from './posts.schema';
import { Model } from 'mongoose';
import { PostsDto } from './posts.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  async createPost(data: PostsDto) {
    const payload = { ...data, id: uuidv4() };
    await this.postModel.create(payload);
    return `Post Created Successfully`;
  }

  async getAll(page: number = 1, limit: number = 6) {
    const skip = (page - 1) * limit;
    const [posts, total] = await Promise.all([
      this.postModel.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.postModel.countDocuments(),
    ]);

    return {
      data: posts,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id: string): Promise<PostDocument | null> {
    return await this.postModel.findOne<PostDocument>({ id });
  }

  async update(id: string, dto: PostsDto) {
    const post = await this.getById(id);

    if (!post) {
      return `Post not found with id ${id}`;
    }

    const updatedPost = await this.postModel.findOneAndUpdate(
      { id },
      { $set: dto },
      { new: true },
    );

    if (!updatedPost) {
      return `Post not found with id ${id}`;
    }
    return `Post Updated Successfully.....`;
  }

  async deleteAll() {
    await this.postModel.deleteMany();
    return `All Posts Deleted Successfully...`;
  }

  async deleteById(id: string) {
    const post = await this.getById(id);

    if (!post) {
      return `Post not found with id ${id}`;
    }

    await this.postModel.findOneAndDelete({ id });
    return `Post Deleted SuccessFully....`;
  }
}
