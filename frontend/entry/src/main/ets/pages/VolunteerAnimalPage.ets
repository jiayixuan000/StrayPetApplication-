// 志愿者：动物档案管理（新增档案 / 修改状态）
import { promptAction } from '@kit.ArkUI';
import { httpGet, httpPost, httpPut, fullUrl } from '../common/HttpUtil';
import { Animal, ReqAnimal, ReqAnimalStatus } from '../common/Models';
import { pickAndUpload } from '../common/PhotoUtil';

@Entry
@Component
struct VolunteerAnimalPage {
  @State list: Animal[] = []
  @State showForm: boolean = false

  // 表单字段
  @State name: string = ''
  @State species: string = '猫'
  @State age: string = ''
  @State gender: string = '公'
  @State furColor: string = ''
  @State personality: string = ''
  @State rescueLocation: string = ''
  @State vaccine: boolean = false
  @State deworming: boolean = false
  @State neutered: boolean = false
  @State description: string = ''
  @State photos: string[] = []
  @State status: string = '待领养'

  aboutToAppear(): void {
    this.load();
  }

  load(): void {
    httpGet('/api/animal/mine').then((res) => {
      if (res.code === 200) {
        this.list = res.data as Animal[];
      }
    });
  }

  addPhoto(): void {
    pickAndUpload().then((url: string) => {
      if (this.photos.length < 4) {
        this.photos.push(url);
        this.photos = this.photos.slice(0);
      } else {
        promptAction.showToast({ message: '最多 4 张' });
      }
    }).catch((err: Error) => {
      promptAction.showToast({ message: '未选择图片' });
    });
  }

  submit(): void {
    if (this.name === '') {
      promptAction.showToast({ message: '请填写动物名字' });
      return;
    }
    httpPost('/api/animal', {
      name: this.name, species: this.species, age: this.age, gender: this.gender,
      furColor: this.furColor, personality: this.personality, rescueLocation: this.rescueLocation,
      vaccine: this.vaccine ? 1 : 0, deworming: this.deworming ? 1 : 0, neutered: this.neutered ? 1 : 0,
      description: this.description, status: this.status, photos: this.photos.join(',')
    } as ReqAnimal).then((res) => {
      if (res.code === 200) {
        promptAction.showToast({ message: '已新增，等待管理员审核' });
        this.showForm = false;
        this.load();
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  changeStatus(item: Animal): void {
    const next: string = item.status === '救助中' ? '待领养' : (item.status === '待领养' ? '已领养' : '待领养');
    httpPut('/api/animal/' + item.id + '/status', { status: next } as ReqAnimalStatus).then((res) => {
      promptAction.showToast({ message: '状态已改为：' + next });
      this.load();
    });
  }

  statusColor(s: string): string {
    if (s === '待领养') return '#2ea44f';
    if (s === '救助中') return '#e67e22';
    return '#8a8a8a';
  }

  build() {
    Column() {
      Row() {
        Text('动物档案管理').fontSize(18).fontWeight(FontWeight.Bold)
        Blank()
        Button(this.showForm ? '收起' : '新增档案').fontSize(13).height(34)
          .onClick(() => { this.showForm = !this.showForm; })
      }.width('100%').padding(12)

      // 新增档案表单
      if (this.showForm) {
        Scroll() {
          Column({ space: 10 }) {
            TextInput({ placeholder: '名字', text: this.name }).width('92%').height(40)
              .onChange((v: string) => { this.name = v; })
            Row({ space: 12 }) {
              ForEach(['猫', '狗'], (s: string) => {
                Text(s).fontSize(14).fontColor(this.species === s ? '#fff' : '#444')
                  .padding({ left: 16, right: 16, top: 6, bottom: 6 })
                  .backgroundColor(this.species === s ? '#5a7bd6' : '#eee').borderRadius(14)
                  .onClick(() => { this.species = s; })
              })
              Text('性别：').fontSize(14)
              ForEach(['公', '母'], (g: string) => {
                Text(g).fontSize(14).fontColor(this.gender === g ? '#fff' : '#555')
                  .backgroundColor(this.gender === g ? '#5a7bd6' : '#eee').padding(6).borderRadius(12)
                  .onClick(() => { this.gender = g; })
              })
            }.width('92%').justifyContent(FlexAlign.Start)
            TextInput({ placeholder: '年龄（如：约2岁）', text: this.age }).width('92%').height(40)
              .onChange((v: string) => { this.age = v; })
            TextInput({ placeholder: '毛色', text: this.furColor }).width('92%').height(40)
              .onChange((v: string) => { this.furColor = v; })
            TextInput({ placeholder: '性格', text: this.personality }).width('92%').height(40)
              .onChange((v: string) => { this.personality = v; })
            TextInput({ placeholder: '救助地点', text: this.rescueLocation }).width('92%').height(40)
              .onChange((v: string) => { this.rescueLocation = v; })
            TextInput({ placeholder: '状态（救助中/待领养/已领养）', text: this.status }).width('92%').height(40)
              .onChange((v: string) => { this.status = v; })
            TextArea({ placeholder: '描述', text: this.description }).width('92%').height(70)
              .onChange((v: string) => { this.description = v; })

            Row({ space: 16 }) {
              Row({ space: 4 }) {
                Checkbox().select(this.vaccine).onChange((v: boolean) => { this.vaccine = v; })
                Text('已疫苗').fontSize(13)
              }
              Row({ space: 4 }) {
                Checkbox().select(this.deworming).onChange((v: boolean) => { this.deworming = v; })
                Text('已驱虫').fontSize(13)
              }
              Row({ space: 4 }) {
                Checkbox().select(this.neutered).onChange((v: boolean) => { this.neutered = v; })
                Text('已绝育').fontSize(13)
              }
            }.width('92%').justifyContent(FlexAlign.Start)

            // 照片
            Column({ space: 6 }) {
              Row({ space: 6 }) {
                ForEach(this.photos, (p: string, index: number) => {
                  Image(fullUrl(p)).width(70).height(70).borderRadius(6).objectFit(ImageFit.Cover)
                }, (p: string) => p)
              }.width('100%')
              Button('添加照片').fontSize(13).height(32).onClick(() => { this.addPhoto(); })
            }.width('92%').alignItems(HorizontalAlign.Start)

            Button('提交档案').width('92%').height(42).onClick(() => { this.submit(); })
              .padding({ bottom: 20 })
          }
          .width('100%').alignItems(HorizontalAlign.Center)
        }.width('100%').height('40%').scrollBar(BarState.Off)
      }

      // 档案列表
      List() {
        ForEach(this.list, (item: Animal) => {
          ListItem() {
            Row({ space: 10 }) {
              Image(fullUrl(item.photos.split(',')[0])).width(60).height(60).borderRadius(6).objectFit(ImageFit.Cover)
              Column({ space: 3 }) {
                Text(item.name + ' · ' + item.species).fontSize(15).fontWeight(FontWeight.Bold)
                Text(item.status).fontSize(12).fontColor(this.statusColor(item.status))
                if (item.auditStatus === 0) {
                  Text('待审核').fontSize(11).fontColor('#e67e22')
                }
              }.alignItems(HorizontalAlign.Start).layoutWeight(1)
              Button('改状态').fontSize(12).height(30).backgroundColor('#5a7bd6')
                .onClick(() => { this.changeStatus(item); })
            }
            .width('100%').padding(10).backgroundColor(Color.White).borderRadius(10)
            .margin({ left: 12, right: 12, bottom: 10 })
          }
        }, (item: Animal) => item.id.toString())
      }.width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}