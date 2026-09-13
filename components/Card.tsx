type CardProps = {
    title: string,
    discription: string
}

export default function Card({title, discription}: CardProps) {
    
    return (
        <div className="card p-4 border rounded-2xl shadow-md">
            <h1 className="font-semibold text-orange-600">{title}</h1>
            <p className="font-stretch-ultra-condensed">{discription}</p>
        </div>
    )
}