'use client'

type User = {
    id: number,
    name: string,
    username: string,
    description: string,
    email: string
}

import { useState } from "react"

export default function FilterUsers({user}: {user: User[]}) {
    const [searchTerm, setSearchTurm ] = useState("")

    const filterUsers = user.filter((user) => {
        console.log('Users',user)
        return user.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase())
    })

    return (
        <div>
            <input 
                type="text" 
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTurm(e.target.value)}
                className="border rounded-2xl p-3 mt-3 mb-3"
            />

            <div>
                {filterUsers.map((user : User) => {
                    return (
                        // <div className="">
                            <div key={user.id} className="card p-4 border rounded-2xl shadow-md ">
                                <h1 className="font-semibold text-orange-600">{user.name}</h1>
                                <p className="font-stretch-ultra-condensed">{user.email}</p>
                            {/* </div> */}
                        </div>
                    )
                })}
            </div>
        </div>
    )
    
}