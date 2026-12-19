// 志愿者：流浪动物上报救助（接单 / 完成）
import { promptAction } from '@kit.ArkUI';
import { httpGet, httpPut, fullUrl } from '../common/HttpUtil';
import { ReportItem, ReqAnimalStatus } from '../common/Models';

@Entry
@Component
struct VolunteerReportPage {
  @State list: ReportItem[] = []
  @State filter: string = '全部'

  aboutToAppear(): void {
    this.load();
  }

  load(): void {
    httpGet('/api/report').then((res) => {
      if (res.code === 200) {
        this.list = res.data as ReportItem[];
      }
    });
  }

  accept(id: number): void {
    httpPut('/api/report/' + id + '/accept').then((res) => {
      promptAction.showToast({ message: res.code === 200 ? '接单成功' : res.msg });
      this.load();
    });
  }

  complete(id: number): void {
    httpPut('/api/report/' + id + '/status', { status: '已完成' } as ReqAnimalStatus).then((res) => {
      promptAction.showToast({ message: res.code === 200 ? '已完成' : res.msg });
      this.load();
    });
  }

  statusColor(s: string): string {
    if (s === '已完成') return '#2ea44f';
    if (s === '已接单') return '#e67e22';
    return '#8a8a8a';
  }

  build() {
    Column() {
      Row() {
        Text('流浪上报救助').fontSize(18).fontWeight(FontWeight.Bold)
        Blank()
        Row({ space: 6 }) {
          ForEach(['全部', '待处理', '已接单', '已完成'], (f: string) => {
            Text(f).fontSize(12)
              .fontColor(this.filter === f ? '#ffffff' : '#666')
              .padding({ left: 8, right: 8, top: 4, bottom: 4 })
              .backgroundColor(this.filter === f ? '#5a7bd6' : '#eee')
              .borderRadius(10)
              .onClick(() => {
                this.filter = f;
                this.load();
              })
          })
        }
      }.width('100%').padding(12)

      List() {
        ForEach(this.list, (item: ReportItem) => {
          if (this.filter === '全部' || item.status === this.filter) {
            ListItem() {
              Column({ space: 6 }) {
                Row({ space: 10 }) {
                  if (item.image !== '') {
                    Image(fullUrl(item.image)).width(60).height(60).borderRadius(6).objectFit(ImageFit.Cover)
                  }
                  Column({ space: 3 }) {
                    Text(item.species + ' · ' + item.location).fontSize(15).fontWeight(FontWeight.Bold)
                    Text(item.description).fontSize(12).fontColor('#666').maxLines(2)
                  }.alignItems(HorizontalAlign.Start).layoutWeight(1)
                }
                Row() {
                  Text(item.status).fontSize(12).fontColor(this.statusColor(item.status))
                  Blank()
                  if (item.status === '待处理') {
                    Button('接单').fontSize(13).height(32).onClick(() => { this.accept(item.id); })
                  } else if (item.status === '已接单') {
                    Button('完成').fontSize(13).height(32).backgroundColor('#2ea44f')
                      .onClick(() => { this.complete(item.id); })
                  }
                }.width('100%')
              }
              .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
              .margin({ left: 12, right: 12, bottom: 10 })
            }
          }
        }, (item: ReportItem) => item.id.toString())
      }.width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}