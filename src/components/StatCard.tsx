interface StatCardProps {
    title: string;
    value: number;
    color: string;
}

function StatCard({title , value , color }: StatCardProps){
    return (
        <div className = {`rounded-xl p-5 text-white shadow-md transition duration-200 hover:shadow-xl hover:scale-105 ${color}`}>
            <p className = "text-sm opacity-90 ">{title}</p>
            <p className = "text-3xl font-bold mt-1">{value}</p>
        </div>
    );
}

export default StatCard;
 