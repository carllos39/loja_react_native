import axios from "axios";

export const inAxios =axios.create({
    baseURL:"http://localhost:8080/api/",
    timeout:10000
});