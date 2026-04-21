import axios from "axios";


const reqst = axios.create({
    baseURL: "http://localhost:5000/api"
})


reqst.interceptors.request.use((config)=>{
    config.headers.setAuthorization(sessionStorage.getItem("gamerTk"))
    return config
})

export default reqst;

