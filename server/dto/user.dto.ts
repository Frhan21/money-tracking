export type User = {
    id: string;
    name: string;
    email: string;
    username: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};
// input: ambil 3 field dari User, tambah passwordHash
export type CreateUser = Pick<User, "name" | "email" | "username"> & {
    passwordHash?: string; // opsional: user Google/GitHub tidak punya password
};
export type UpdateUser = Partial<CreateUser>;
