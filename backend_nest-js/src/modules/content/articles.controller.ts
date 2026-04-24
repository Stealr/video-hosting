import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ArticleListQueryDto } from './dto/article-list-query.dto';
import { ArticlesService } from './articles.service';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articles: ArticlesService) {}

  @Get()
  index(@Query() q: ArticleListQueryDto) {
    return this.articles.index(q);
  }

  @Get(':id')
  show(@Param('id', ParseIntPipe) id: number) {
    return this.articles.show(id);
  }
}
