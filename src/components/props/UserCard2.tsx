type UserCard2Props = {
    name: string;
    age: number;
    email: string;
    isAdmin: boolean;
}

// function UserCard2({ name, age, email, isAdmin }: UserCard2Props) {
function UserCard2({ userDetails }: {userDetails: UserCard2Props}) {
    const { name, age, email, isAdmin } = userDetails

    return (
        <div className="border border-blue-500 text-blue-500 font-bold p-2.5 m-2.5">
            <h3>{name} <span className="text-fuchsia-400">{isAdmin && '👑'}</span></h3>
            <p>Age: {age}</p>
            <p>Email: {email}</p>
        </div>
    )
}

// // Define PropTypes (Unnecessary in TypeScript, but shown here for reference)
// UserCard2.propTypes = {
//     name: PropTypes.string.isRequired,
//     age: PropTypes.number.isRequired,
//     email: PropTypes.string,
//     isAdmin: PropTypes.bool,
// }

export default UserCard2