export default function Prayer({name,time}){
    return(
        <>
            <div className="prayer">
                <p>{name}</p>
                <p>{time}</p>
            </div>
        </>
    )
}