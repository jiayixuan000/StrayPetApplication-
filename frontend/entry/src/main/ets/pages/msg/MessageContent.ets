// 消息 Tab：通知列表
import { httpGet, httpPut } from '../../common/HttpUtil';
import { Notice } from '../../common/Models';

@Component
export struct MessageContent {
  @State notices: Notice[] = []

  aboutToAppear(): void {
    this.load();
  }

  load(): void {
    httpGet('/api/notification').then((res) => {
      if (res.code === 200) {
        this.notices = res.data as Notice[];
      }
    });
  }

  markRead(item: Notice): void {
    httpPut('/api/notification/' + item.id + '/read').then((res) => {
      if (res.code === 200) {
        item.isRead = 1;
        this.notices = this.notices.slice(0);
      }
    });
  }

  build() {
    Column() {
      Row() {
        Text('消息通知').fontSize(18).fontWeight(FontWeight.Bold)
      }.width('100%').padding(16).justifyContent(FlexAlign.Start)

      if (this.notices.length === 0) {
        Text('暂无消息').fontSize(14).fontColor('#b0b0b0').margin({ top: 60 })
      } else {
        List() {
          ForEach(this.notices, (item: Notice) => {
            ListItem() {
              Column({ space: 6 }) {
                Row() {
                  Text(item.title).fontSize(16).fontWeight(item.isRead === 1 ? FontWeight.Normal : FontWeight.Bold)
                  Blank()
                  if (item.isRead === 0) {
                    Text('未读').fontSize(11).fontColor('#e74c3c')
                  }
                }.width('100%')
                Text(item.content).fontSize(13).fontColor('#666666')
                Text(item.type).fontSize(11).fontColor('#5a7bd6')
              }
              .width('100%').padding(12)
              .backgroundColor(Color.White).borderRadius(10)
              .margin({ left: 12, right: 12, bottom: 10 })
              .onClick(() => { this.markRead(item); })
            }
          }, (item: Notice) => item.id.toString())
        }
        .width('100%').scrollBar(BarState.Off)
      }
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}