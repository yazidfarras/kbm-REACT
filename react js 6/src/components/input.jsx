export default function Input({ label, type="text", onChange, value, placeholder }) {

    


    return (
        <div>
           {label && <div>{label}</div>}
            <input type={type}
                onChange={onChange}
                value={value}
                placeholder={placeholder} />

        </div>
    )
}