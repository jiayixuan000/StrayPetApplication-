// 动物详情页
import { router, promptAction } from '@kit.ArkUI';
import { httpGet, httpPost, httpDelete, fullUrl } from '../common/HttpUtil';
import { Animal, ReqFavorite } from '../common/Models';

@Entry
@Component
struct AnimalDetailPage {
  @State animal: Animal | null = null
  @State photos: string[] = []
  @State currentPhoto: string = ''
  @State photoIdx: number = 0
  @State favStatus: string = '收藏'

  aboutToAppear(): void {
    const params = router.getParams() as Record<string, Object>;
    const id: number = Number(params['id']);
    this.load(id);
  }

  load(id: number): void {
    httpGet('/api/animal/' + id).then((res) => {
      if (res.code === 200) {
        const a = res.data as Animal;
        this.animal = a;
        this.photos = a.photos === '' ? [] : a.photos.split(',');
        if (this.photos.length > 0) {
          this.currentPhoto = this.photos[0];
        }
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  toggleFav(): void {
    if (this.animal === null) return;
    if (this.favStatus === '已收藏') {
      httpDelete('/api/favorite/' + this.animal.id).then(() => { this.favStatus = '收藏'; });
    } else {
      httpPost('/api/favorite', { animalId: this.animal.id } as ReqFavorite).then(() => { this.favStatus = '已收藏'; });
    }
  }

  apply(): void {
    if (this.animal === null) return;
    router.pushUrl({
      url: 'pages/ApplyPage',
      params: { animalId: this.animal.id, animalName: this.animal.name }
    });
  }

  yesText(n: number | null): string {
    return n === 1 ? '是' : '否';
  }

  build() {
    Column() {
      if (this.animal !== null) {
        if (this.currentPhoto !== '') {
          Image(fullUrl(this.currentPhoto))
            .width('100%').height(250).objectFit(ImageFit.Cover)
        }
        Row({ space: 8 }) {
          ForEach(this.photos, (p: string, index: number) => {
            Image(fullUrl(p))
              .width(60).height(60).borderRadius(6).objectFit(ImageFit.Cover)
              .border({ width: this.photoIdx === index ? 2 : 0, color: '#5a7bd6' })
              .onClick(() => {
                this.currentPhoto = p;
                this.photoIdx = index;
              })
          }, (p: string) => p)
        }.width('100%').padding({ left: 12, right: 12, top: 8 })

        Scroll() {
          Column({ space: 10 }) {
            Row({ space: 8 }) {
              Text(this.animal.name).fontSize(24).fontWeight(FontWeight.Bold)
              Text(this.animal.species).fontSize(16).fontColor('#8a8a8a')
              Text(this.animal.status).fontSize(12).fontColor('#ffffff')
                .backgroundColor('#2ea6a9').padding({ left: 8, right: 8, top: 3, bottom: 3 }).borderRadius(6)
            }.width('94%').justifyContent(FlexAlign.Start)

            Row({ space: 24 }) {
              Text('性别 ' + this.animal.gender).fontSize(13).fontColor('#444')
              Text('年龄 ' + (this.animal.age === null ? '未知' : this.animal.age)).fontSize(13).fontColor('#444')
              Text('毛色 ' + this.animal.furColor).fontSize(13).fontColor('#444')
            }.width('94%').justifyContent(FlexAlign.Start)

            Text('救助地点：' + this.animal.rescueLocation)
              .fontSize(13).fontColor('#666').width('94%').textAlign(TextAlign.Start)

            Column({ space: 8 }) {
              Text('健康信息').fontSize(16).fontWeight(FontWeight.Bold)
              Row({ space: 24 }) {
                Text('疫苗：' + this.yesText(this.animal.vaccine)).fontSize(13)
                Text('驱虫：' + this.yesText(this.animal.deworming)).fontSize(13)
                Text('绝育：' + this.yesText(this.animal.neutered)).fontSize(13)
              }
            }
            .width('94%').padding(12).backgroundColor(Color.White).borderRadius(8)
            .alignItems(HorizontalAlign.Start)

            Text('性格：' + this.animal.personality).fontSize(14).width('94%').textAlign(TextAlign.Start)
            Text('介绍：' + this.animal.description).fontSize(14).fontColor('#555')
              .lineHeight(22).width('94%').textAlign(TextAlign.Start)

            Row({ space: 12 }) {
              Button(this.favStatus === '已收藏' ? '取消收藏' : '收藏')
                .layoutWeight(1).height(44).backgroundColor('#e8b04a')
                .onClick(() => { this.toggleFav(); })
              Button('申请领养')
                .layoutWeight(1).height(44)
                .enabled(this.animal.status === '待领养')
                .onClick(() => { this.apply(); })
            }.width('94%').padding({ bottom: 30 })
          }
          .width('100%').alignItems(HorizontalAlign.Center)
        }
        .width('100%').scrollBar(BarState.Off)
      }
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}