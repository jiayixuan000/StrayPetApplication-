// 管理员：数据统计
import { promptAction } from '@kit.ArkUI';
import { httpGet } from '../common/HttpUtil';

@Entry
@Component
struct AdminStatsPage {
  @State stats: Record<string, number> = {}

  aboutToAppear(): void {
    httpGet('/api/stats').then((res) => {
      if (res.code === 200) {
        this.stats = res.data as Record<string, number>;
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  @Builder
  statCard(title: string, value: number, color: string) {
    Column({ space: 6 }) {
      Text(value + '').fontSize(26).fontWeight(FontWeight.Bold).fontColor(color)
      Text(title).fontSize(13).fontColor('#666')
    }
    .layoutWeight(1).padding(14)
    .backgroundColor(Color.White).borderRadius(10)
  }

  build() {
    Column() {
      Row() { Text('平台数据统计').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      Scroll() {
        Column({ space: 12 }) {
          Row({ space: 12 }) {
            this.statCard('本月上报', this.stats['monthReport'] ?? 0, '#e67e22')
            this.statCard('成功领养', this.stats['adopted'] ?? 0, '#2ea44f')
          }.width('94%')
          Row({ space: 12 }) {
            this.statCard('待领养动物', this.stats['adoptable'] ?? 0, '#5a7bd6')
            this.statCard('动物总数', this.stats['totalAnimal'] ?? 0, '#8a6d3b')
          }.width('94%')
          Row({ space: 12 }) {
            this.statCard('用户总数', this.stats['totalUser'] ?? 0, '#16a085')
            this.statCard('志愿者数', this.stats['totalVolunteer'] ?? 0, '#2c3e50')
          }.width('94%')
          Row({ space: 12 }) {
            this.statCard('待审档案', this.stats['pendingAnimal'] ?? 0, '#e74c3c')
            this.statCard('待审申请', this.stats['pendingAdoption'] ?? 0, '#f39c12')
          }.width('94%')
          Text('待处理上报：' + (this.stats['pendingReport'] ?? 0))
            .fontSize(14).width('94%').padding(12).backgroundColor(Color.White).borderRadius(8)
        }
        .width('100%').alignItems(HorizontalAlign.Center).padding({ top: 4, bottom: 20 })
      }
      .width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}