// 登录 / 注册页
import { router, promptAction } from '@kit.ArkUI';
import { httpPost } from '../common/HttpUtil';
import { ReqLogin, ReqRegister } from '../common/Models';

@Entry
@Component
struct LoginPage {
  @State username: string = ''
  @State password: string = ''
  @State nickname: string = ''
  @State isRegister: boolean = false
  @State loading: boolean = false

  aboutToAppear(): void {
    const token: string = AppStorage.get<string>('token') ?? '';
    if (token !== '') {
      this.goMain();
    }
  }

  goMain(): void {
    router.replaceUrl({ url: 'pages/MainPage' });
  }

  login(): void {
    if (this.username === '' || this.password === '') {
      promptAction.showToast({ message: '请输入用户名和密码' });
      return;
    }
    this.loading = true;
    httpPost('/api/auth/login', { username: this.username, password: this.password } as ReqLogin).then((res) => {
      this.loading = false;
      if (res.code === 200) {
        const data = res.data as Record<string, Object>;
        AppStorage.setOrCreate('token', data['token'] as string);
        AppStorage.setOrCreate('userId', data['id'] as number);
        AppStorage.setOrCreate('username', data['username'] as string);
        AppStorage.setOrCreate('nickname', data['nickname'] as string);
        AppStorage.setOrCreate('role', data['role'] as number);
        AppStorage.setOrCreate('avatar', data['avatar'] as string);
        promptAction.showToast({ message: '登录成功' });
        this.goMain();
      } else {
        promptAction.showToast({ message: res.msg });
      }
    }).catch((err: Error) => {
      this.loading = false;
      promptAction.showToast({ message: '网络错误，请确认后端已启动' });
    });
  }

  register(): void {
    if (this.username === '' || this.password === '') {
      promptAction.showToast({ message: '请输入用户名和密码' });
      return;
    }
    this.loading = true;
    httpPost('/api/auth/register', { username: this.username, password: this.password, nickname: this.nickname } as ReqRegister)
      .then((res) => {
        this.loading = false;
        if (res.code === 200) {
          promptAction.showToast({ message: '注册成功，正在登录...' });
          this.login();
        } else {
          promptAction.showToast({ message: res.msg });
        }
      }).catch((err: Error) => {
      this.loading = false;
      promptAction.showToast({ message: '网络错误，请确认后端已启动' });
    });
  }

  build() {
    Column() {
      // 顶部标题
      Column({ space: 8 }) {
        Image($r('app.media.icon'))
          .width(90).height(90)
          .borderRadius(20)
        Text('校园流浪动物救助')
          .fontSize(26).fontWeight(FontWeight.Bold)
        Text('让每一个毛孩子都有家')
          .fontSize(14).fontColor('#8a8a8a')
      }.width('100%').margin({ top: 90, bottom: 30 })

      Column({ space: 14 }) {
        TextInput({ placeholder: '用户名' })
          .width('82%').height(46)
          .onChange((v: string) => { this.username = v })

        if (this.isRegister) {
          TextInput({ placeholder: '昵称（选填）' })
            .width('82%').height(46)
            .onChange((v: string) => { this.nickname = v })
        }

        TextInput({ placeholder: '密码' })
          .width('82%').height(46)
          .type(InputType.Password)
          .onChange((v: string) => { this.password = v })

        Button(this.isRegister ? '注册' : '登录')
          .width('82%').height(46)
          .fontSize(18)
          .enabled(!this.loading)
          .onClick(() => {
            if (this.isRegister) { this.register(); } else { this.login(); }
          })

        Row() {
          Text(this.isRegister ? '已有账号？去登录' : '还没有账号？去注册')
            .fontSize(14).fontColor('#5a7bd6')
            .onClick(() => { this.isRegister = !this.isRegister })
        }.width('82%').justifyContent(FlexAlign.End)
      }.width('100%')

      Blank()
      Text('账号示例：student / volunteer / admin ，密码均为 123456')
        .fontSize(12).fontColor('#b0b0b0').margin({ bottom: 24 })
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}