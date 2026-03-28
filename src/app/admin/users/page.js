import UsersList from "@/components/admin/users/usersList";


export default function AdminUsersPage() {

    const users = [
        {
            id: 1,
            username: "Mohammadreza",
            phoneNumber: "09123456789",
            name: "محمدرضا فرضی",
            email: "user1@example.com",
            role: 'admin',
        },
        {
            id: 2,
            username: "Alireza",
            phoneNumber: "09123456789",
            name: "علیرضا فرضی",
            email: "user2@example.com",
            role: 'seller',
        },
        {
            id: 3,
            username: "Hossein",
            phoneNumber: "09123456789",
            name: "حسین فرضی",
            email: "user3@example.com",
            role: "user",
        },
    ]

    return (
    <div className="w-full max-w-480 flex flex-col items-center justify-center my-10 gap-4 mx-auto">
        <UsersList users={users}></UsersList>
    </div>
  );
}
