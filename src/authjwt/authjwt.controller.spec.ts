import { Test, TestingModule } from '@nestjs/testing';
import { AuthjwtController } from './authjwt.controller';

describe('AuthjwtController', () => {
  let controller: AuthjwtController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthjwtController],
    }).compile();

    controller = module.get<AuthjwtController>(AuthjwtController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
