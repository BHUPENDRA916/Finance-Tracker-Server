import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../../models/User';
import { getRole, requireAdmin, requireAuth, UserRole } from '../../auth/rbac';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

export const resolvers = {
  Query: {
    me: async (_: unknown, __: unknown, context: { user?: InstanceType<typeof User> }) => {
      requireAuth(context);
      return context.user!;
    },
    users: async (_: unknown, __: unknown, context: { user?: InstanceType<typeof User> }) => {
      requireAdmin(context);
      return User.find().select('-password').sort({ createdAt: -1 });
    },
  },

  Mutation: {
    register: async (_: unknown, { name, email, password }: { name: string; email: string; password: string }) => {
      const existingUser = await User.findOne({ email });
      if (existingUser) throw new Error('User already exists');
      const hashedPassword = await bcrypt.hash(password, 10);
      const isFirstUser = (await User.countDocuments()) === 0;
      const role = isFirstUser ? UserRole.ADMIN : UserRole.ANALYST;
      const user = await User.create({ name, email, password: hashedPassword, role });
      const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
      return { token, user };
    },
    login: async (_: unknown, { email, password }: { email: string; password: string }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error('Invalid credentials');
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error('Invalid credentials');
      const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
      return { token, user };
    },
    updateUserRole: async (
      _: unknown,
      { userId, role }: { userId: string; role: UserRole },
      context: { user?: InstanceType<typeof User> }
    ) => {
      requireAdmin(context);
      if (!Object.values(UserRole).includes(role)) throw new Error('Invalid role');
      const target = await User.findById(userId);
      if (!target) throw new Error('User not found');
      target.role = role;
      await target.save();
      const updated = await User.findById(target._id).select('-password');
      if (!updated) throw new Error('User not found');
      return updated;
    },
  },

  User: {
    id: (parent: { _id?: { toString: () => string }; id?: string }) =>
      parent._id?.toString() ?? parent.id ?? '',
    role: (parent: InstanceType<typeof User>) => getRole(parent),
  },
};
