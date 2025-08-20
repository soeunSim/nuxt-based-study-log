// 기본 응답 구조
interface ResponseStructure<T = unknown> {
    code: ResponseCode;
    payload: T;
}

// 통신 에러 구조
interface APIError {
    [key: string]: any;
    statusCode: number;
    fatal: boolean;
    unhandlled: boolean;
    data: {
        timestamp: string;
        status: number;
        error: string;
        path: string;
    };
    __nuxt_error: boolean;
}
