import { Test, TestingModule } from '@nestjs/testing';
import { ProductinfoController } from './productinfo.controller';

describe('ProductinfoController', () => {
  let controller: ProductinfoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductinfoController],
    }).compile();

    controller = module.get<ProductinfoController>(ProductinfoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
