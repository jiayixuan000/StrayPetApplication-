import type AbilityConstant from "@ohos:app.ability.AbilityConstant";
import UIAbility from "@ohos:app.ability.UIAbility";
import type Want from "@ohos:app.ability.Want";
import abilityAccessCtrl from "@ohos:abilityAccessCtrl";
import hilog from "@ohos:hilog";
import type window from "@ohos:window";
const DOMAIN: number = 0x0000;
const TAG: string = 'StrayPet';
export default class EntryAbility extends UIAbility {
    onCreate(want: Want, launchParam: AbilityConstant.LaunchParam): void {
        hilog.info(DOMAIN, TAG, '%{public}s', 'Ability onCreate');
    }
    onDestroy(): void {
        hilog.info(DOMAIN, TAG, '%{public}s', 'Ability onDestroy');
    }
    onWindowStageCreate(windowStage: window.WindowStage): void {
        hilog.info(DOMAIN, TAG, '%{public}s', 'Ability onWindowStageCreate');
        // 请求网络与相册权限（鸿蒙权限控制考点）
        const atManager = abilityAccessCtrl.createAtManager();
        try {
            atManager.requestPermissionsFromUser(this.context, ['ohos.permission.INTERNET', 'ohos.permission.READ_MEDIA'])
                .then((result) => {
                hilog.info(DOMAIN, TAG, '权限请求完成: %{public}s', JSON.stringify(result));
            }).catch((err: Error) => {
                hilog.info(DOMAIN, TAG, '权限请求失败: %{public}s', JSON.stringify(err));
            });
        }
        catch (e) {
            hilog.info(DOMAIN, TAG, '权限请求异常: %{public}s', JSON.stringify(e));
        }
        windowStage.loadContent('pages/LoginPage', (err) => {
            if (err.code) {
                hilog.error(DOMAIN, TAG, 'Failed to load the content. Cause: %{public}s', JSON.stringify(err) ?? '');
                return;
            }
            hilog.info(DOMAIN, TAG, 'Succeeded in loading the content.');
        });
    }
    onWindowStageDestroy(): void {
        hilog.info(DOMAIN, TAG, '%{public}s', 'Ability onWindowStageDestroy');
    }
    onForeground(): void {
        hilog.info(DOMAIN, TAG, '%{public}s', 'Ability onForeground');
    }
    onBackground(): void {
        hilog.info(DOMAIN, TAG, '%{public}s', 'Ability onBackground');
    }
}
