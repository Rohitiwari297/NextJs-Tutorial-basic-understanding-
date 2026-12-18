type profileParams = {
    params: Promise<{name: string}>  // why this promise
}

export default async function({params} : profileParams) {

    const pageParams = await params;
    const username = pageParams.name
    console.log('this is the value from params:', username)


    //DEMO DATA OF USER PROFILE

   const users = [
        {
            id: 1,
            name: "Rohit",
            email: "rohit.sharma@gmail.com",
            bio: "Full Stack Developer passionate about building web applications."
        },
        {
            id: 2,
            name: "Priya",
            email: "priya.singh@gmail.com",
            bio: "UI/UX Designer who loves creating clean and user-friendly interfaces."
        },
        {
            id: 3,
            name: "Amit",
            email: "amit.verma@gmail.com",
            bio: "Backend Developer working with Node.js, Express and MongoDB."
        },
        {
            id: 4,
            name: "Neha",
            email: "neha.gupta@gmail.com",
            bio: "Frontend Developer specializing in React and modern JavaScript."
        },
        {
            id: 5,
            name: "Rahul",
            email: "rahul.tiwari@gmail.com",
            bio: "Software Engineer interested in JavaScript, TypeScript and open source."
        }
    ];

    const user = users.find((user) => user.name.toLocaleLowerCase() === username.toLocaleLowerCase())

    if (!user ) {
        return <div>{`this ${username} is not found!`}</div>
    }

    return (
        <div>
            <h1>{`${user?.name}'s Profile`}</h1>
            <p>{`${user?.email}`}</p>
            <p>{user?.bio}</p>
        </div>
    )
}