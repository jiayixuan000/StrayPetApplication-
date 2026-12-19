import photoAccessHelper from "@ohos:file.photoAccessHelper";
import request from "@ohos:request";
import { BASE_URL } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { ApiResult } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
/** 从相册选一张图片并上传，返回图片路径（如 /api/files/xxxx/xx.jpg） */
export function pickAndUpload(): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        const photoPicker = new photoAccessHelper.PhotoViewPicker();
        const options = new photoAccessHelper.PhotoSelectOptions();
        options.MIMEType = photoAccessHelper.PhotoViewMIMETypes.IMAGE_TYPE;
        options.maxSelectNumber = 1;
        photoPicker.select(options).then((result: photoAccessHelper.PhotoSelectResult) => {
            const uris: Array<string> = result.photoUris;
            if (uris.length === 0) {
                reject(new Error('未选择图片'));
                return;
            }
            doUpload(uris[0]).then((url: string) => resolve(url)).catch((e: Error) => reject(e));
        }).catch((err: Error) => {
            reject(err);
        });
    });
}
function doUpload(fileUri: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        const token: string = AppStorage.get<string>('token') ?? '';
        const header: Record<string, string> = { 'Authorization': 'Bearer ' + token };
        const config: request.UploadConfig = {
            url: BASE_URL + '/api/file/upload',
            header: header,
            method: 'POST',
            files: [{ filename: 'photo.jpg', name: 'file', uri: fileUri, type: 'image/jpeg' }],
            data: [],
            index: 1
        };
        request.uploadFile(getContext(), config).then((task: request.UploadTask) => {
            task.on('complete', (resp) => {
                let text: string = typeof resp === 'string' ? resp : JSON.stringify(resp);
                try {
                    const api: ApiResult = JSON.parse(text) as ApiResult;
                    if (api.code === 200) {
                        const data = api.data as Record<string, string>;
                        resolve(data['url']);
                    }
                    else {
                        reject(new Error(api.msg));
                    }
                }
                catch (e) {
                    reject(e);
                }
            });
            task.on('fail', (err) => {
                reject(err);
            });
        }).catch((err: Error) => {
            reject(err);
        });
    });
}
