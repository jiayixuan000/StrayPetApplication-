// 主页面：底部四个 Tab（首页 / 消息 / 上报 / 我的）
import { HomeContent } from './home/HomeContent';
import { MessageContent } from './msg/MessageContent';
import { ReportContent } from './report/ReportContent';
import { MineContent } from './mine/MineContent';

@Entry
@Component
struct MainPage {
  @State currentIndex: number = 0

  build() {
    Tabs({ barPosition: BarPosition.End, index: this.currentIndex }) {
      TabContent() {
        HomeContent()
      }.tabBar(this.tabBuilder('首页', 0))

      TabContent() {
        MessageContent()
      }.tabBar(this.tabBuilder('消息', 1))

      TabContent() {
        ReportContent()
      }.tabBar(this.tabBuilder('上报', 2))

      TabContent() {
        MineContent()
      }.tabBar(this.tabBuilder('我的', 3))
    }
    .barHeight(56)
    .onChange((index: number) => { this.currentIndex = index; })
  }

  @Builder
  tabBuilder(title: string, index: number) {
    Column({ space: 2 }) {
      Text(title)
        .fontSize(16)
        .fontColor(this.currentIndex === index ? '#5a7bd6' : '#999999')
        .fontWeight(this.currentIndex === index ? FontWeight.Bold : FontWeight.Normal)
    }.width('100%').height('100%').justifyContent(FlexAlign.Center)
  }
}