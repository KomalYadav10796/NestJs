import { Test, TestingModule } from '@nestjs/testing';
import { DbstudentService } from './dbstudent.service';

describe('DbstudentService', () => {
  let service: DbstudentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DbstudentService],
    }).compile();

    service = module.get<DbstudentService>(DbstudentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
