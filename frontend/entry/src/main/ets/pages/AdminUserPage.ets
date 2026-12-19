// 管理员：用户管理
import { promptAction } from '@kit.ArkUI';
import { httpGet, httpPut } from '../common/HttpUtil';
import { UserInfo, ReqRole, ReqNum } from '../common/Models';

@Entry
@Component
struct AdminUserPage {
  @State list: UserInfo[] = []

  aboutToAppear(): void {
    this.load();
  }

  load(): void {
    httpGet('/api/user').then((res) => {
      if (res.code === 200) {
        this.list = res.data as UserInfo[];
      }
    });
  }

  setRole(id: number): void {
    httpPut('/api/user/' + id + '/role', { role: 1 } as ReqRole).then((res) => {
      promptAction.showToast({ message: res.code === 200 ? '已开通志愿者' : res.msg });
      this.load();
    });
  }

  setStatus(id: number, status: number): void {
    httpPut('/api/user/' + id + '/status', { status: status } as ReqNum).then((res) => {
      promptAction.showToast({ message: status === 1 ? '已封禁' : '已解封' });
      this.load();
    });
  }

  roleText(r: number): string {
    return r === 2 ? '管理员' : (r === 1 ? '志愿者' : '学生');
  }

  build() {
    Column() {
      Row() { Text('用户管理').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      List() {
        ForEach(this.list, (item: UserInfo) => {
          ListItem() {
            Column({ space: 6 }) {
              Row() {
                Text(item.username + '（' + item.nickname + '）').fontSize(15).fontWeight(FontWeight.Bold)
                Blank()
                Text(this.roleText(item.role)).fontSize(12).fontColor('#5a7bd6')
                if (item.status === 1) {
                  Text('已封禁').fontSize(12).fontColor('#e74c3c')
                }
              }.width('100%')
              Row({ space: 10 }) {
                if (item.role === 0) {
                  Button('开通志愿者').fontSize(12).height(30).onClick(() => { this.setRole(item.id); })
                }
                if (item.status === 0) {
                  Button('封禁').fontSize(12).height(30).backgroundColor('#e74c3c')
                    .onClick(() => { this.setStatus(item.id, 1); })
                } else {
                  Button('解封').fontSize(12).height(30).backgroundColor('#2ea44f')
                    .onClick(() => { this.setStatus(item.id, 0); })
                }
              }.width('100%').justifyContent(FlexAlign.End)
            }
            .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
            .margin({ left: 12, right: 12, bottom: 10 })
          }
        }, (item: UserInfo) => item.id.toString())
      }.width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}