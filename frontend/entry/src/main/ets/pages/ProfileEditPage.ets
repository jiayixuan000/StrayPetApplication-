// 个人信息修改
import { router, promptAction } from '@kit.ArkUI';
import { httpGet, httpPut, fullUrl } from '../common/HttpUtil';
import { UserInfo, ReqProfile } from '../common/Models';

@Entry
@Component
struct ProfileEditPage {
  @State nickname: string = ''
  @State phone: string = ''
  @State email: string = ''
  @State avatar: string = ''

  aboutToAppear(): void {
    httpGet('/api/user/me').then((res) => {
      if (res.code === 200) {
        const u = res.data as UserInfo;
        this.nickname = u.nickname === null ? '' : u.nickname;
        this.phone = u.phone === null ? '' : u.phone;
        this.email = u.email === null ? '' : u.email;
        this.avatar = u.avatar === null ? '' : u.avatar;
      }
    });
  }

  save(): void {
    httpPut('/api/user/profile', { nickname: this.nickname, phone: this.phone, email: this.email } as ReqProfile)
      .then((res) => {
        if (res.code === 200) {
          AppStorage.setOrCreate('nickname', this.nickname);
          promptAction.showToast({ message: '保存成功' });
          router.back();
        } else {
          promptAction.showToast({ message: res.msg });
        }
      }).catch((err: Error) => {
      promptAction.showToast({ message: '网络错误' });
    });
  }

  build() {
    Column() {
      Row() { Text('个人信息修改').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      Column({ space: 12 }) {
        if (this.avatar !== '') {
          Image(fullUrl(this.avatar)).width(70).height(70).borderRadius(35).objectFit(ImageFit.Cover)
        } else {
          Image($r('app.media.icon')).width(70).height(70).borderRadius(35)
        }
        Text('头像暂支持管理员/志愿者上传，学生请使用昵称修改').fontSize(12).fontColor('#b0b0b0')

        TextInput({ placeholder: '昵称', text: this.nickname })
          .width('90%').height(44)
          .onChange((v: string) => { this.nickname = v; })
        TextInput({ placeholder: '手机号', text: this.phone })
          .width('90%').height(44).type(InputType.PhoneNumber)
          .onChange((v: string) => { this.phone = v; })
        TextInput({ placeholder: '邮箱', text: this.email })
          .width('90%').height(44).type(InputType.Email)
          .onChange((v: string) => { this.email = v; })

        Button('保存').width('92%').height(46).fontSize(17)
          .onClick(() => { this.save(); })
      }
      .width('100%').alignItems(HorizontalAlign.Center).margin({ top: 10 })
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}