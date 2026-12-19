import http from "@ohos:net.http";
// 后端地址：模拟器访问宿主机用 10.0.2.2；真机请改成电脑局域网 IP
export const BASE_URL: string = 'http://10.0.2.2:8081';
export interface ApiResult {
    code: number;
    msg: string;
    data: Object | null;
}
export function httpGet(path: string): Promise<ApiResult> {
    return request('GET', path, undefined);
}
export function httpPost(path: string, body?: Object): Promise<ApiResult> {
    return request('POST', path, body);
}
export function httpPut(path: string, body?: Object): Promise<ApiResult> {
    return request('PUT', path, body);
}
export function httpDelete(path: string): Promise<ApiResult> {
    return request('DELETE', path, undefined);
}
function request(method: string, path: string, body?: Object): Promise<ApiResult> {
    return new Promise<ApiResult>((resolve, reject) => {
        const httpRequest = http.createHttp();
        const token: string = AppStorage.get<string>('token') ?? '';
        const header: Record<string, string> = { 'Content-Type': 'application/json' };
        if (token !== '') {
            header['Authorization'] = 'Bearer ' + token;
        }
        const options: http.HttpRequestOptions = {
            method: method as http.RequestMethod,
            header: header,
            expectDataType: http.HttpDataType.STRING,
            connectTimeout: 10000,
            readTimeout: 15000
        };
        if (body !== undefined) {
            options.extraData = JSON.stringify(body);
        }
        httpRequest.request(BASE_URL + path, options).then((res: http.HttpResponse) => {
            let api: ApiResult;
            try {
                const text: string = typeof res.result === 'string' ? (res.result as string) : JSON.stringify(res.result);
                api = JSON.parse(text) as ApiResult;
            }
            catch (e) {
                api = { code: 500, msg: '数据解析失败', data: null };
            }
            if (res.responseCode === 401) {
                AppStorage.setOrCreate('token', '');
            }
            resolve(api);
        }).catch((err: Error) => {
            reject(err);
        });
    });
}
/** 拼接完整图片地址 */
export function fullUrl(url: string | null): string {
    if (url === null || url === '') {
        return '';
    }
    if (url.startsWith('http')) {
        return url;
    }
    return BASE_URL + url;
}
