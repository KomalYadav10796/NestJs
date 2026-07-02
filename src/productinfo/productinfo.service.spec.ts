import { Test, TestingModule } from '@nestjs/testing';
import { ProductinfoService } from './productinfo.service';

describe('ProductinfoService', () => {
  let service: ProductinfoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductinfoService],
    }).compile();

    service = module.get<ProductinfoService>(ProductinfoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
