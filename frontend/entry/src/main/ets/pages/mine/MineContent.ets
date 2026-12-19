// 我的 Tab：个人中心 + 角色管理入口
import { router, promptAction } from '@kit.ArkUI';

@Component
export struct MineContent {
  @State nickname: string = AppStorage.get<string>('nickname') ?? ''
  @State role: number = AppStorage.get<number>('role') ?? 0

  roleText(): string {
    if (this.role === 2) return '管理员';
    if (this.role === 1) return '志愿者';
    return '普通学生';
  }

  logout(): void {
    AppStorage.setOrCreate('token', '');
    AppStorage.setOrCreate('userId', 0);
    AppStorage.setOrCreate('nickname', '');
    AppStorage.setOrCreate('role', 0);
    router.replaceUrl({ url: 'pages/LoginPage' });
  }

  @Builder
  menuItem(label: string, page: string) {
    Row() {
      Text(label).fontSize(15)
      Blank()
      Text('>').fontColor('#c0c0c0')
    }
    .width('92%').height(50).padding({ left: 16, right: 16 })
    .backgroundColor(Color.White).borderRadius(8)
    .margin({ bottom: 8 })
    .onClick(() => { router.pushUrl({ url: page }); })
  }

  build() {
    Scroll() {
      Column() {
        // 个人信息头部
        Column({ space: 6 }) {
          Image($r('app.media.icon')).width(70).height(70).borderRadius(35)
          Text(this.nickname === '' ? '未登录' : this.nickname).fontSize(20).fontWeight(FontWeight.Bold)
          Text(this.roleText()).fontSize(13).fontColor('#5a7bd6')
        }
        .width('100%').padding({ top: 28, bottom: 20 })

        Column() {
          this.menuItem('我的领养申请', 'pages/MyAdoptionsPage')
          this.menuItem('我的上报记录', 'pages/ReportListPage')
          this.menuItem('我的收藏', 'pages/FavoritePage')
          this.menuItem('养宠科普', 'pages/KnowledgePage')
          this.menuItem('个人信息修改', 'pages/ProfileEditPage')
        }.width('92%')

        // 志愿者 / 管理员入口
        if (this.role === 1 || this.role === 2) {
          Text('志愿工作').fontSize(15).fontWeight(FontWeight.Bold).width('92%').textAlign(TextAlign.Start)
            .padding({ top: 12, bottom: 8 })
          Column() {
            this.menuItem('流浪上报救助', 'pages/VolunteerReportPage')
            this.menuItem('领养申请审核', 'pages/VolunteerAdoptionPage')
            this.menuItem('动物档案管理', 'pages/VolunteerAnimalPage')
          }.width('92%')
        }

        if (this.role === 2) {
          Text('管理功能').fontSize(15).fontWeight(FontWeight.Bold).width('100%').textAlign(TextAlign.Start)
            .padding({ top: 12, bottom: 8 })
          Column() {
            this.menuItem('用户管理', 'pages/AdminUserPage')
            this.menuItem('动物档案审核', 'pages/AdminAnimalPage')
            this.menuItem('公告管理', 'pages/AdminAnnouncementPage')
            this.menuItem('数据统计', 'pages/AdminStatsPage')
          }.width('92%')
        }

        Button('退出登录')
          .width('92%').height(46).margin({ top: 16, bottom: 30 })
          .backgroundColor('#e74c3c')
          .onClick(() => { this.logout(); })
      }
      .width('100%').alignItems(HorizontalAlign.Center)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
    .scrollBar(BarState.Off)
  }
}