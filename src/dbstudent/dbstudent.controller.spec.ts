import { Test, TestingModule } from '@nestjs/testing';
import { DbstudentController } from './dbstudent.controller';

describe('DbstudentController', () => {
  let controller: DbstudentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DbstudentController],
    }).compile();

    controller = module.get<DbstudentController>(DbstudentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
