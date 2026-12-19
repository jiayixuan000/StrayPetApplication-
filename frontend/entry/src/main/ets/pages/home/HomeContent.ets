// 首页 Tab：公告轮播 + 动物卡片 + 分类筛选
import { router } from '@kit.ArkUI';
import { httpGet } from '../../common/HttpUtil';
import { fullUrl } from '../../common/HttpUtil';
import { Animal, Announcement } from '../../common/Models';

@Component
export struct HomeContent {
  @State announcements: Announcement[] = [];
  @State animals: Animal[] = [];
  @State filter: string = '全部'

  aboutToAppear(): void {
    this.loadAll();
  }

  loadAll(): void {
    httpGet('/api/announcement').then((res) => {
      if (res.code === 200) {
        this.announcements = res.data as Announcement[];
      }
    });
    this.loadAnimals();
  }

  loadAnimals(): void {
    let path: string = '/api/animal';
    if (this.filter !== '全部') {
      path = path + '?species=' + encodeURIComponent(this.filter);
    }
    httpGet(path).then((res) => {
      if (res.code === 200) {
        this.animals = res.data as Animal[];
      }
    });
  }

  statusColor(s: string): string {
    if (s === '待领养') return '#2ea44f';
    if (s === '救助中') return '#e67e22';
    return '#8a8a8a';
  }

  build() {
    Scroll() {
      Column() {
        // 公告轮播
        if (this.announcements.length > 0) {
          Swiper() {
            ForEach(this.announcements, (item: Announcement) => {
              Column() {
                Text(item.title).fontSize(18).fontWeight(FontWeight.Bold).fontColor('#ffffff')
                Text(item.type).fontSize(12).fontColor('#ffe6b3').margin({ top: 4 })
                Text(item.content).fontSize(12).fontColor('#ffffff').maxLines(2)
                  .textOverflow({ overflow: TextOverflow.Ellipsis }).margin({ top: 8 })
              }.width('100%').padding(16).alignItems(HorizontalAlign.Start)
              .backgroundColor('#5a7bd6').borderRadius(12)
            })
          }.width('92%').height(120).autoPlay(true).loop(true)
          .indicator(true)
          .margin({ top: 10 })
        }

        // 分类筛选
        Row({ space: 10 }) {
          ForEach(['全部', '猫', '狗'], (f: string) => {
            Text(f)
              .fontSize(14)
              .fontColor(this.filter === f ? '#ffffff' : '#444444')
              .padding({ left: 16, right: 16, top: 6, bottom: 6 })
              .backgroundColor(this.filter === f ? '#5a7bd6' : '#ffffff')
              .borderRadius(16)
              .onClick(() => {
                this.filter = f;
                this.loadAnimals();
              })
          })
        }.margin({ top: 12 }).width('100%').justifyContent(FlexAlign.Center)

        Text('待领养毛孩子')
          .fontSize(16).fontWeight(FontWeight.Bold)
          .width('100%').textAlign(TextAlign.Start).padding({ left: 16, top: 8, bottom: 4 })

        // 动物列表
        if (this.animals.length === 0) {
          Text('暂无符合条件的动物').fontSize(14).fontColor('#b0b0b0').margin({ top: 40 })
        } else {
          List() {
            ForEach(this.animals, (item: Animal) => {
              ListItem() {
                Row({ space: 12 }) {
                  Image(fullUrl(item.photos.split(',')[0]))
                    .width(80).height(80).borderRadius(10).objectFit(ImageFit.Cover)
                  Column({ space: 5 }) {
                    Row() {
                      Text(item.name).fontSize(18).fontWeight(FontWeight.Bold)
                      Text(item.species).fontSize(12).fontColor('#8a8a8a')
                    }
                    Text('年龄：' + (item.age === null ? '未知' : item.age)).fontSize(13).fontColor('#666666')
                    Text(item.status).fontSize(12).fontColor(this.statusColor(item.status))
                      .padding({ left: 8, right: 8, top: 2, bottom: 2 })
                      .backgroundColor('#f0f0f0').borderRadius(8)
                  }.alignItems(HorizontalAlign.Start)
                  Blank()
                  Text('查看 >').fontSize(13).fontColor('#5a7bd6')
                }
                .width('100%')
                .padding(12)
                .backgroundColor(Color.White).borderRadius(10)
                .margin({ left: 12, right: 12, bottom: 10 })
                .onClick(() => {
                  router.pushUrl({ url: 'pages/AnimalDetailPage', params: { id: item.id } });
                })
              }
            }, (item: Animal) => item.id.toString())
          }
          .width('100%')
          .scrollBar(BarState.Off)
          .edgeEffect(EdgeEffect.Spring)
        }
      }
      .width('100%')
      .alignItems(HorizontalAlign.Center)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
    .scrollBar(BarState.Off)
  }
}