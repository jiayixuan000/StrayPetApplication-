// 我的收藏
import { router, promptAction } from '@kit.ArkUI';
import { httpGet, fullUrl } from '../common/HttpUtil';
import { Animal } from '../common/Models';

@Entry
@Component
struct FavoritePage {
  @State items: Record<string, Object>[] = []

  aboutToAppear(): void {
    httpGet('/api/favorite/mine').then((res) => {
      if (res.code === 200) {
        this.items = res.data as Array<Record<string, Object>>;
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  animalOf(entry: Record<string, Object>): Animal {
    return entry['animal'] as Animal;
  }

  build() {
    Column() {
      Row() { Text('我的收藏').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      if (this.items.length === 0) {
        Text('暂无收藏，去首页看看毛孩子吧').fontSize(14).fontColor('#b0b0b0').margin({ top: 60 })
      } else {
        List() {
          ForEach(this.items, (entry: Record<string, Object>) => {
            ListItem() {
              Row({ space: 10 }) {
                Image(fullUrl(this.animalOf(entry).photos.split(',')[0]))
                  .width(72).height(72).borderRadius(8).objectFit(ImageFit.Cover)
                Column({ space: 4 }) {
                  Text(this.animalOf(entry).name).fontSize(16).fontWeight(FontWeight.Bold)
                  Text(this.animalOf(entry).species + ' · ' + (this.animalOf(entry).age === null ? '未知年龄' : this.animalOf(entry).age))
                    .fontSize(13).fontColor('#888')
                  Text(this.animalOf(entry).status).fontSize(12).fontColor('#2ea6a9')
                }.alignItems(HorizontalAlign.Start).layoutWeight(1)
                Blank()
                Text('查看 >').fontSize(13).fontColor('#5a7bd6')
              }
              .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
              .margin({ left: 12, right: 12, bottom: 10 })
              .onClick(() => { router.pushUrl({ url: 'pages/AnimalDetailPage', params: { id: this.animalOf(entry).id } }); })
            }
          }, (entry: Record<string, Object>) => this.animalOf(entry).id.toString())
        }.width('100%').scrollBar(BarState.Off)
      }
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}