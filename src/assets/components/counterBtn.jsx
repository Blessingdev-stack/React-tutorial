
import {useState} from "react"

export default function counterBtn() {
    const[count, setCount] = useState(0)
    const handlePress = () => {
        setCount(count + 1)
    }
    return (
    <div>
        <h1 className= "text-2xl ml-6">
            {count}
        </h1>
        <button onClick={handlePress}>

            increase me by 1

        </button>
    </div>
  )
};