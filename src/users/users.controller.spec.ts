import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeUsersService: Partial<UsersService>;
  let fakeAuthService: Partial<AuthService>;

  beforeEach(async () => {
    fakeUsersService = {
      findOne: (id: number) => {
        return Promise.resolve({
          id,
          email: 'test@gmail.com',
          password: 'password',
        } as User);
      },
      findAll: () => {
        return Promise.resolve([
          {
            id: 1,
            email: 'test@gmail.com',
            password: 'password',
          },
        ] as User[]);
      },
    };
    fakeAuthService = {
      signIn: (email: string, password: string) => {
        return Promise.resolve({ id: 1, email, password } as User);
      },
    };

    const module = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        { provide: UsersService, useValue: fakeUsersService },
        { provide: AuthService, useValue: fakeAuthService },
      ],
    }).compile();

    controller = module.get(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findOne returns a user', async () => {
    const user = await controller.findUser('1');
    expect(user).toBeDefined();
  });

  it('findAll returns an array of users', async () => {
    const users = await controller.findAll();

    expect(users).toHaveLength(1);
  });

  it('signin updates session object and returns user', async () => {
    const session = { userId: -10 };
    const user = await controller.signIn(
      {
        email: 'test@gmail.com',
        password: 'password',
      },
      session,
    );

    expect(user).toBeDefined();
    expect(session.userId).toEqual(1);
  });
});
