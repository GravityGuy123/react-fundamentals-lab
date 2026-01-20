type UserProfileProps = {
    name: string;
    email: string;
}

export default function UserProfile({ user }: {user: UserProfileProps}) {

    return (
        <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
        </div>
    )
}