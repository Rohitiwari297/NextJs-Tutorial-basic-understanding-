import FilterUsers from "@/components/FilterUsers";

export default async function Apicall() {
    
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();
    console.log(data);
    
    return (
        <>
            <h1>API CALL - Data</h1>
            <div className="flex flex-row">
                <FilterUsers user={data} />

            </div>

        </>
    );
}