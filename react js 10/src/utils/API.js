import axios from "axios";

const getData = async () => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        console.log(response);
        return response.data;

    } catch (error) {
        console.log (error);

    }
}

export { getData };