type ListProp<T extends string | number> = {
    arr: T[];
}
export default function List<T extends string | number>({ arr }: ListProp<T>) {
    return (
        <>
            <ul>
                {arr.map((item: T, index: number) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </>

    )
}