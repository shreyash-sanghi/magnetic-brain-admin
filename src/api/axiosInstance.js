    import axios from 'axios';

    export const axiosInstance = axios.create({
        baseURL:  'http://localhost:7002/api/v1',
        timeout: 10000,
        headers: {
            'Content-Type': 'application/json',
        },
    });

    export const  axiosInstanceFile = axios.create({
        baseURL:  'http://localhost:7002/api/v1',
        timeout: 10000,
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });