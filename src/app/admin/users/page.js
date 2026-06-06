import UsersList from "@/components/admin/users/usersList";


export default function AdminUsersPage() {

    return (
            <div>
                <div className="w-full p-2">
                    <h1 className="text-2xl font-bold text-text-6">
                        کاربران
                    </h1>

                </div>
                <UsersList></UsersList>
            </div>
    );
}
