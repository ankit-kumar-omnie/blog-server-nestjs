import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsDto } from './posts.dto';

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Post('create')
  async createPost(@Body() dto: PostsDto) {
    try {
      return await this.postsService.createPost(dto);
    } catch (error) {
      throw error;
    }
  }

  @Get()
  async getAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 9,
  ) {
    try {
      return await this.postsService.getAll(page, limit);
    } catch (error) {
      throw error;
    }
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    try {
      return await this.postsService.getById(id);
    } catch (error) {
      throw error;
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: PostsDto) {
    try {
      return await this.postsService.update(id, dto);
    } catch (error) {
      throw error;
    }
  }

  @Delete()
  async deleteAll() {
    try {
      return await this.postsService.deleteAll();
    } catch (error) {
      throw error;
    }
  }

  @Delete(':id')
  async deleteById(@Param('id') id: string) {
    try {
      return await this.postsService.deleteById(id);
    } catch (error) {
      throw error;
    }
  }
}
