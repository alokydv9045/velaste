import { auth } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import UserModel from '@/lib/models/UserModel';

export const GET = auth(async (req: any) => {
  if (!req.auth || !req.auth.user?.isAdmin) {
    return Response.json(
      { message: 'unauthorized' },
      {
        status: 401,
      },
    );
  }
  await dbConnect();
  const users = await UserModel.find();
  return Response.json(users);
}) as any;

export const DELETE = auth(async (req: any) => {
  if (!req.auth || !req.auth.user?.isAdmin) {
    return Response.json(
      { message: 'unauthorized' },
      {
        status: 401,
      },
    );
  }

  try {
    const { ids } = await req.json();
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return Response.json({ message: 'Invalid or empty IDs list' }, { status: 400 });
    }

    await dbConnect();

    // Protect admins from bulk deletion
    const adminsCount = await UserModel.countDocuments({ _id: { $in: ids }, isAdmin: true });
    if (adminsCount > 0) {
      return Response.json({ message: 'Cannot bulk delete admins' }, { status: 400 });
    }

    const result = await UserModel.deleteMany({ _id: { $in: ids }, isAdmin: false });

    return Response.json({
      message: `${result.deletedCount} users deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (err: any) {
    return Response.json({ message: err.message }, { status: 500 });
  }
}) as any;

