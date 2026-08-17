
/**
 * 臺北市兒童新樂園「海洋總動員」
 *
 * Minecraft Education / MakeCode Blockly 自訂積木
 */

//% weight=100 color=#168BD2 icon="\uf1d8"
namespace 海洋總動員 {
    // 固定建築原點
    let originX = 0
    let originY = 0
    let originZ = 0
    let originReady = false

    // 垂直基準修正：
    // 原程式內部最低層使用 y = -2。
    // 統一向上平移 2 格後，實際建築最低點 = 玩家設定原點的相對 Y = 0。
    // 因此不會再清除或建造到玩家原點下方。
    let buildYOffset = 2

    // 主要尺寸
    let diameterSetting = 40
    let totalHeightSetting = 15
    let frontDistanceSetting = 8

    // 細部尺寸
    let platformInsetSetting = 1
    let supportRadiusSetting = 16
    let horseRadiusSetting = 12
    let horseCountSetting = 12
    let fenceHeightSetting = 3

    // 木馬尺寸
    let horseLengthSetting = 3
    let horseBodyHeightSetting = 2
    let horseBaseYSetting = 3
    let horsePoleTopSetting = 9

    // 中央塔尺寸
    let towerHalfWidthSetting = 3
    let towerBodyHeightSetting = 6
    let towerAxisHeightSetting = 6

    // 入口尺寸
    let entranceWidthSetting = 10
    let entranceLengthSetting = 8

    // 地基與平台方塊
    let foundationBlockSetting = STONE_BRICKS
    let lowerBaseBlockSetting = BLUE_CONCRETE
    let platformBlockSetting = LIGHT_BLUE_CONCRETE
    let outerRingBlockSetting = BLOCK_OF_QUARTZ
    let centerBlockSetting = BLUE_CONCRETE
    let middleRingBlockSetting = WHITE_CONCRETE
    let trackBlockSetting = GRAY_CONCRETE
    let trackTrimBlockSetting = YELLOW_CONCRETE

    // 中央塔方塊
    let towerBaseBlockSetting = STONE_BRICKS
    let towerBodyBlockSetting = BLUE_CONCRETE
    let towerWindowBlockSetting = LIGHT_BLUE_CONCRETE
    let towerTopBlockSetting = BLOCK_OF_QUARTZ
    let towerAxisBlockSetting = BLOCK_OF_QUARTZ
    let towerAccentBlockSetting = LIGHT_BLUE_CONCRETE

    // 屋頂方塊
    let roofMainBlockSetting = BLUE_CONCRETE
    let roofPatternBlockSetting = LIGHT_BLUE_CONCRETE
    let roofLowerBlockSetting = BLUE_CONCRETE
    let fasciaMainBlockSetting = BLUE_CONCRETE
    let fasciaAccentBlockSetting = LIGHT_BLUE_CONCRETE
    let fasciaTrimBlockSetting = BLOCK_OF_QUARTZ

    // 支柱與鋼架方塊
    let supportPoleBlockSetting = YELLOW_CONCRETE
    let supportBeamBlockSetting = LIGHT_BLUE_CONCRETE
    let supportRingBlockSetting = BLUE_CONCRETE
    let supportLightBlockSetting = SEA_LANTERN

    // 木馬方塊
    let horsePoleBlockSetting = YELLOW_CONCRETE
    let horsePrimaryBlockSetting = WHITE_CONCRETE
    let horseSecondaryBlockSetting = PINK_CONCRETE
    let horseThirdBlockSetting = LIGHT_BLUE_CONCRETE
    let saddleBlockSetting = RED_CONCRETE

    // 屋頂裝飾與燈光方塊
    let shellBlockSetting = PINK_CONCRETE
    let pearlBlockSetting = SEA_LANTERN
    let roofLightBlockSetting = SEA_LANTERN

    // 圍欄與入口方塊
    let fenceBlockSetting = BLUE_CONCRETE
    let entrancePostBlockSetting = BLOCK_OF_QUARTZ
    let entranceCrossbarBlockSetting = BLUE_CONCRETE
    let pathBaseBlockSetting = STONE_BRICKS
    let pathSurfaceBlockSetting = WHITE_CONCRETE
    let pathGuideBlockSetting = LIGHT_BLUE_CONCRETE

    // 動態座標與半徑
    let circleMinX = -20
    let circleMaxX = 19
    let circleMinZ = 8
    let circleMaxZ = 47
    let carouselCenterX = -0.5
    let carouselCenterZ = 27.5
    let towerX = 0
    let towerZ = 28
    let outerRadius = 19.5
    let platformRadius = 18.5
    let maximumY = 14
    let roofEdgeY = 10
    let supportTopY = 9

    /**
     * 將目前玩家位置設為固定建築原點
     */
    //% blockId=ocean_carousel_set_origin
    //% block="設定目前位置為海洋總動員原點"
    //% weight=100
    export function setOrigin(): void {
        let currentPosition = player.position()

        originX = Math.floor(
            currentPosition.getValue(Axis.X)
        )
        originY = Math.floor(
            currentPosition.getValue(Axis.Y)
        )
        originZ = Math.floor(
            currentPosition.getValue(Axis.Z)
        )
        originReady = true
    }

    /**
     * 設定整體尺寸
     */
    //% blockId=ocean_carousel_set_main_size
    //% block="設定整體尺寸|直徑 $diameter|總高度 $totalHeight|前方距離 $frontDistance"
    //% inlineInputMode=external
    //% diameter.defl=40 diameter.min=24 diameter.max=56
    //% totalHeight.defl=15 totalHeight.min=12 totalHeight.max=24
    //% frontDistance.defl=8 frontDistance.min=4 frontDistance.max=20
    //% weight=95
    export function setMainSize(
        diameter: number,
        totalHeight: number,
        frontDistance: number
    ): void {
        diameterSetting = clamp(
            Math.round(diameter),
            24,
            56
        )
        totalHeightSetting = clamp(
            Math.round(totalHeight),
            12,
            24
        )
        frontDistanceSetting = clamp(
            Math.round(frontDistance),
            4,
            20
        )
    }

    /**
     * 設定平台、支柱、木馬與圍欄尺寸
     */
    //% blockId=ocean_carousel_set_detail_size
    //% block="設定細部尺寸|平台內縮 $platformInset|支柱半徑 $supportRadius|木馬半徑 $horseRadius|木馬數量 $horseCount|圍欄高度 $fenceHeight"
    //% inlineInputMode=external
    //% platformInset.defl=1 platformInset.min=1 platformInset.max=5
    //% supportRadius.defl=16 supportRadius.min=8 supportRadius.max=24
    //% horseRadius.defl=12 horseRadius.min=5 horseRadius.max=20
    //% horseCount.defl=12 horseCount.min=6 horseCount.max=20
    //% fenceHeight.defl=3 fenceHeight.min=2 fenceHeight.max=5
    //% weight=90
    export function setDetailSize(
        platformInset: number,
        supportRadius: number,
        horseRadius: number,
        horseCount: number,
        fenceHeight: number
    ): void {
        platformInsetSetting = clamp(
            Math.round(platformInset),
            1,
            5
        )
        supportRadiusSetting = clamp(
            Math.round(supportRadius),
            8,
            24
        )
        horseRadiusSetting = clamp(
            Math.round(horseRadius),
            5,
            20
        )
        horseCountSetting = clamp(
            Math.round(horseCount),
            6,
            20
        )
        fenceHeightSetting = clamp(
            Math.round(fenceHeight),
            2,
            5
        )
    }

    /**
     * 設定木馬尺寸
     */
    //% blockId=ocean_carousel_set_horse_size
    //% block="設定木馬尺寸|木馬長度 $horseLength|身體高度 $bodyHeight|木馬離地高度 $horseBaseY|吊桿高度 $poleTopY"
    //% inlineInputMode=external
    //% horseLength.defl=3 horseLength.min=3 horseLength.max=7
    //% bodyHeight.defl=2 bodyHeight.min=1 bodyHeight.max=3
    //% horseBaseY.defl=3 horseBaseY.min=2 horseBaseY.max=6
    //% poleTopY.defl=9 poleTopY.min=7 poleTopY.max=16
    //% weight=85
    export function setHorseSize(
        horseLength: number,
        bodyHeight: number,
        horseBaseY: number,
        poleTopY: number
    ): void {
        horseLengthSetting = makeOddInRange(
            horseLength,
            3,
            7
        )
        horseBodyHeightSetting = clamp(
            Math.round(bodyHeight),
            1,
            3
        )
        horseBaseYSetting = clamp(
            Math.round(horseBaseY),
            2,
            6
        )
        horsePoleTopSetting = clamp(
            Math.round(poleTopY),
            7,
            16
        )
    }

    /**
     * 設定中央塔尺寸
     */
    //% blockId=ocean_carousel_set_tower_size
    //% block="設定中央塔尺寸|塔身半寬 $towerHalfWidth|塔身高度 $towerBodyHeight|主軸高度 $axisHeight"
    //% inlineInputMode=external
    //% towerHalfWidth.defl=3 towerHalfWidth.min=2 towerHalfWidth.max=5
    //% towerBodyHeight.defl=6 towerBodyHeight.min=4 towerBodyHeight.max=9
    //% axisHeight.defl=6 axisHeight.min=3 axisHeight.max=10
    //% weight=80
    export function setTowerSize(
        towerHalfWidth: number,
        towerBodyHeight: number,
        axisHeight: number
    ): void {
        towerHalfWidthSetting = clamp(
            Math.round(towerHalfWidth),
            2,
            5
        )
        towerBodyHeightSetting = clamp(
            Math.round(towerBodyHeight),
            4,
            9
        )
        towerAxisHeightSetting = clamp(
            Math.round(axisHeight),
            3,
            10
        )
    }

    /**
     * 設定入口道路尺寸
     */
    //% blockId=ocean_carousel_set_entrance_size
    //% block="設定入口道路尺寸|道路寬度 $entranceWidth|道路長度 $entranceLength"
    //% inlineInputMode=external
    //% entranceWidth.defl=10 entranceWidth.min=6 entranceWidth.max=16
    //% entranceLength.defl=8 entranceLength.min=4 entranceLength.max=20
    //% weight=75
    export function setEntranceSize(
        entranceWidth: number,
        entranceLength: number
    ): void {
        entranceWidthSetting = clamp(
            Math.round(entranceWidth),
            6,
            16
        )
        entranceLengthSetting = clamp(
            Math.round(entranceLength),
            4,
            20
        )
    }

    /**
     * 設定地基與平台各部位方塊
     */
    //% blockId=ocean_carousel_set_base_blocks
    //% block="設定地基平台方塊|最底層 $foundationBlock|底座 $lowerBaseBlock|旋轉平台 $platformBlock|白色外圈 $outerRingBlock|中央圓區 $centerBlock|中間圓環 $middleRingBlock|木馬運行區 $trackBlock|外側裝飾環 $trackTrimBlock"
    //% inlineInputMode=external
    //% foundationBlock.shadow=minecraftBlock foundationBlock.defl=STONE_BRICKS
    //% lowerBaseBlock.shadow=minecraftBlock lowerBaseBlock.defl=BLUE_CONCRETE
    //% platformBlock.shadow=minecraftBlock platformBlock.defl=LIGHT_BLUE_CONCRETE
    //% outerRingBlock.shadow=minecraftBlock outerRingBlock.defl=BLOCK_OF_QUARTZ
    //% centerBlock.shadow=minecraftBlock centerBlock.defl=BLUE_CONCRETE
    //% middleRingBlock.shadow=minecraftBlock middleRingBlock.defl=WHITE_CONCRETE
    //% trackBlock.shadow=minecraftBlock trackBlock.defl=GRAY_CONCRETE
    //% trackTrimBlock.shadow=minecraftBlock trackTrimBlock.defl=YELLOW_CONCRETE
    //% weight=70
    export function setBaseBlocks(
        foundationBlock: number,
        lowerBaseBlock: number,
        platformBlock: number,
        outerRingBlock: number,
        centerBlock: number,
        middleRingBlock: number,
        trackBlock: number,
        trackTrimBlock: number
    ): void {
        foundationBlockSetting = foundationBlock
        lowerBaseBlockSetting = lowerBaseBlock
        platformBlockSetting = platformBlock
        outerRingBlockSetting = outerRingBlock
        centerBlockSetting = centerBlock
        middleRingBlockSetting = middleRingBlock
        trackBlockSetting = trackBlock
        trackTrimBlockSetting = trackTrimBlock
    }

    /**
     * 設定中央塔各部位方塊
     */
    //% blockId=ocean_carousel_set_tower_blocks
    //% block="設定中央塔方塊|塔底 $towerBaseBlock|塔身 $towerBodyBlock|窗戶 $towerWindowBlock|塔頂框 $towerTopBlock|中央主軸 $towerAxisBlock|主軸條紋 $towerAccentBlock"
    //% inlineInputMode=external
    //% towerBaseBlock.shadow=minecraftBlock towerBaseBlock.defl=STONE_BRICKS
    //% towerBodyBlock.shadow=minecraftBlock towerBodyBlock.defl=BLUE_CONCRETE
    //% towerWindowBlock.shadow=minecraftBlock towerWindowBlock.defl=LIGHT_BLUE_CONCRETE
    //% towerTopBlock.shadow=minecraftBlock towerTopBlock.defl=BLOCK_OF_QUARTZ
    //% towerAxisBlock.shadow=minecraftBlock towerAxisBlock.defl=BLOCK_OF_QUARTZ
    //% towerAccentBlock.shadow=minecraftBlock towerAccentBlock.defl=LIGHT_BLUE_CONCRETE
    //% weight=65
    export function setTowerBlocks(
        towerBaseBlock: number,
        towerBodyBlock: number,
        towerWindowBlock: number,
        towerTopBlock: number,
        towerAxisBlock: number,
        towerAccentBlock: number
    ): void {
        towerBaseBlockSetting = towerBaseBlock
        towerBodyBlockSetting = towerBodyBlock
        towerWindowBlockSetting = towerWindowBlock
        towerTopBlockSetting = towerTopBlock
        towerAxisBlockSetting = towerAxisBlock
        towerAccentBlockSetting = towerAccentBlock
    }

    /**
     * 設定屋頂與側板方塊
     */
    //% blockId=ocean_carousel_set_roof_blocks
    //% block="設定屋頂方塊|屋頂主色 $roofMainBlock|屋頂放射紋 $roofPatternBlock|屋頂下層 $roofLowerBlock|側板主色 $fasciaMainBlock|側板裝飾 $fasciaAccentBlock|側板邊框 $fasciaTrimBlock"
    //% inlineInputMode=external
    //% roofMainBlock.shadow=minecraftBlock roofMainBlock.defl=BLUE_CONCRETE
    //% roofPatternBlock.shadow=minecraftBlock roofPatternBlock.defl=LIGHT_BLUE_CONCRETE
    //% roofLowerBlock.shadow=minecraftBlock roofLowerBlock.defl=BLUE_CONCRETE
    //% fasciaMainBlock.shadow=minecraftBlock fasciaMainBlock.defl=BLUE_CONCRETE
    //% fasciaAccentBlock.shadow=minecraftBlock fasciaAccentBlock.defl=LIGHT_BLUE_CONCRETE
    //% fasciaTrimBlock.shadow=minecraftBlock fasciaTrimBlock.defl=BLOCK_OF_QUARTZ
    //% weight=60
    export function setRoofBlocks(
        roofMainBlock: number,
        roofPatternBlock: number,
        roofLowerBlock: number,
        fasciaMainBlock: number,
        fasciaAccentBlock: number,
        fasciaTrimBlock: number
    ): void {
        roofMainBlockSetting = roofMainBlock
        roofPatternBlockSetting = roofPatternBlock
        roofLowerBlockSetting = roofLowerBlock
        fasciaMainBlockSetting = fasciaMainBlock
        fasciaAccentBlockSetting = fasciaAccentBlock
        fasciaTrimBlockSetting = fasciaTrimBlock
    }

    /**
     * 設定屋頂支柱與鋼架方塊
     */
    //% blockId=ocean_carousel_set_support_blocks
    //% block="設定屋頂支架方塊|金色支柱 $poleBlock|放射鋼梁 $beamBlock|環形主梁 $ringBlock|支柱燈光 $supportLightBlock"
    //% inlineInputMode=external
    //% poleBlock.shadow=minecraftBlock poleBlock.defl=YELLOW_CONCRETE
    //% beamBlock.shadow=minecraftBlock beamBlock.defl=LIGHT_BLUE_CONCRETE
    //% ringBlock.shadow=minecraftBlock ringBlock.defl=BLUE_CONCRETE
    //% supportLightBlock.shadow=minecraftBlock supportLightBlock.defl=SEA_LANTERN
    //% weight=55
    export function setSupportBlocks(
        poleBlock: number,
        beamBlock: number,
        ringBlock: number,
        supportLightBlock: number
    ): void {
        supportPoleBlockSetting = poleBlock
        supportBeamBlockSetting = beamBlock
        supportRingBlockSetting = ringBlock
        supportLightBlockSetting = supportLightBlock
    }

    /**
     * 設定木馬各部位方塊
     */
    //% blockId=ocean_carousel_set_horse_blocks
    //% block="設定木馬方塊|吊桿 $horsePoleBlock|木馬顏色一 $horsePrimaryBlock|木馬顏色二 $horseSecondaryBlock|木馬顏色三 $horseThirdBlock|馬鞍 $saddleBlock"
    //% inlineInputMode=external
    //% horsePoleBlock.shadow=minecraftBlock horsePoleBlock.defl=YELLOW_CONCRETE
    //% horsePrimaryBlock.shadow=minecraftBlock horsePrimaryBlock.defl=WHITE_CONCRETE
    //% horseSecondaryBlock.shadow=minecraftBlock horseSecondaryBlock.defl=PINK_CONCRETE
    //% horseThirdBlock.shadow=minecraftBlock horseThirdBlock.defl=LIGHT_BLUE_CONCRETE
    //% saddleBlock.shadow=minecraftBlock saddleBlock.defl=RED_CONCRETE
    //% weight=50
    export function setHorseBlocks(
        horsePoleBlock: number,
        horsePrimaryBlock: number,
        horseSecondaryBlock: number,
        horseThirdBlock: number,
        saddleBlock: number
    ): void {
        horsePoleBlockSetting = horsePoleBlock
        horsePrimaryBlockSetting = horsePrimaryBlock
        horseSecondaryBlockSetting = horseSecondaryBlock
        horseThirdBlockSetting = horseThirdBlock
        saddleBlockSetting = saddleBlock
    }

    /**
     * 設定屋頂裝飾與燈光方塊
     */
    //% blockId=ocean_carousel_set_decor_blocks
    //% block="設定屋頂裝飾方塊|貝殼 $shellBlock|珍珠 $pearlBlock|屋頂燈光 $roofLightBlock"
    //% inlineInputMode=external
    //% shellBlock.shadow=minecraftBlock shellBlock.defl=PINK_CONCRETE
    //% pearlBlock.shadow=minecraftBlock pearlBlock.defl=SEA_LANTERN
    //% roofLightBlock.shadow=minecraftBlock roofLightBlock.defl=SEA_LANTERN
    //% weight=45
    export function setDecorationBlocks(
        shellBlock: number,
        pearlBlock: number,
        roofLightBlock: number
    ): void {
        shellBlockSetting = shellBlock
        pearlBlockSetting = pearlBlock
        roofLightBlockSetting = roofLightBlock
    }

    /**
     * 設定圍欄與入口道路方塊
     */
    //% blockId=ocean_carousel_set_fence_path_blocks
    //% block="設定圍欄入口方塊|安全欄杆 $fenceBlock|入口柱 $entrancePostBlock|入口橫桿 $entranceCrossbarBlock|道路底座 $pathBaseBlock|道路表面 $pathSurfaceBlock|中央導引線 $pathGuideBlock"
    //% inlineInputMode=external
    //% fenceBlock.shadow=minecraftBlock fenceBlock.defl=BLUE_CONCRETE
    //% entrancePostBlock.shadow=minecraftBlock entrancePostBlock.defl=BLOCK_OF_QUARTZ
    //% entranceCrossbarBlock.shadow=minecraftBlock entranceCrossbarBlock.defl=BLUE_CONCRETE
    //% pathBaseBlock.shadow=minecraftBlock pathBaseBlock.defl=STONE_BRICKS
    //% pathSurfaceBlock.shadow=minecraftBlock pathSurfaceBlock.defl=WHITE_CONCRETE
    //% pathGuideBlock.shadow=minecraftBlock pathGuideBlock.defl=LIGHT_BLUE_CONCRETE
    //% weight=40
    export function setFencePathBlocks(
        fenceBlock: number,
        entrancePostBlock: number,
        entranceCrossbarBlock: number,
        pathBaseBlock: number,
        pathSurfaceBlock: number,
        pathGuideBlock: number
    ): void {
        fenceBlockSetting = fenceBlock
        entrancePostBlockSetting = entrancePostBlock
        entranceCrossbarBlockSetting = entranceCrossbarBlock
        pathBaseBlockSetting = pathBaseBlock
        pathSurfaceBlockSetting = pathSurfaceBlock
        pathGuideBlockSetting = pathGuideBlock
    }

    /**
     * 恢復預設設定
     */
    //% blockId=ocean_carousel_reset_defaults
    //% block="海洋總動員恢復預設設定"
    //% weight=35
    export function resetDefaults(): void {
        diameterSetting = 40
        totalHeightSetting = 15
        frontDistanceSetting = 8

        platformInsetSetting = 1
        supportRadiusSetting = 16
        horseRadiusSetting = 12
        horseCountSetting = 12
        fenceHeightSetting = 3

        horseLengthSetting = 3
        horseBodyHeightSetting = 2
        horseBaseYSetting = 3
        horsePoleTopSetting = 9

        towerHalfWidthSetting = 3
        towerBodyHeightSetting = 6
        towerAxisHeightSetting = 6

        entranceWidthSetting = 10
        entranceLengthSetting = 8

        foundationBlockSetting = STONE_BRICKS
        lowerBaseBlockSetting = BLUE_CONCRETE
        platformBlockSetting = LIGHT_BLUE_CONCRETE
        outerRingBlockSetting = BLOCK_OF_QUARTZ
        centerBlockSetting = BLUE_CONCRETE
        middleRingBlockSetting = WHITE_CONCRETE
        trackBlockSetting = GRAY_CONCRETE
        trackTrimBlockSetting = YELLOW_CONCRETE

        towerBaseBlockSetting = STONE_BRICKS
        towerBodyBlockSetting = BLUE_CONCRETE
        towerWindowBlockSetting = LIGHT_BLUE_CONCRETE
        towerTopBlockSetting = BLOCK_OF_QUARTZ
        towerAxisBlockSetting = BLOCK_OF_QUARTZ
        towerAccentBlockSetting = LIGHT_BLUE_CONCRETE

        roofMainBlockSetting = BLUE_CONCRETE
        roofPatternBlockSetting = LIGHT_BLUE_CONCRETE
        roofLowerBlockSetting = BLUE_CONCRETE
        fasciaMainBlockSetting = BLUE_CONCRETE
        fasciaAccentBlockSetting = LIGHT_BLUE_CONCRETE
        fasciaTrimBlockSetting = BLOCK_OF_QUARTZ

        supportPoleBlockSetting = YELLOW_CONCRETE
        supportBeamBlockSetting = LIGHT_BLUE_CONCRETE
        supportRingBlockSetting = BLUE_CONCRETE
        supportLightBlockSetting = SEA_LANTERN

        horsePoleBlockSetting = YELLOW_CONCRETE
        horsePrimaryBlockSetting = WHITE_CONCRETE
        horseSecondaryBlockSetting = PINK_CONCRETE
        horseThirdBlockSetting = LIGHT_BLUE_CONCRETE
        saddleBlockSetting = RED_CONCRETE

        shellBlockSetting = PINK_CONCRETE
        pearlBlockSetting = SEA_LANTERN
        roofLightBlockSetting = SEA_LANTERN

        fenceBlockSetting = BLUE_CONCRETE
        entrancePostBlockSetting = BLOCK_OF_QUARTZ
        entranceCrossbarBlockSetting = BLUE_CONCRETE
        pathBaseBlockSetting = STONE_BRICKS
        pathSurfaceBlockSetting = WHITE_CONCRETE
        pathGuideBlockSetting = LIGHT_BLUE_CONCRETE
    }

    /**
     * 建造完整海洋總動員
     */
    //% blockId=ocean_carousel_build_all
    //% block="建造完整海洋總動員"
    //% weight=30
    export function buildAll(): void {
        ensureOrigin()
        updateCalculatedValues()

        player.say("開始建造海洋總動員")

        clearArea()
        buildCircularBasePart()
        buildEntrancePathPart()
        buildCentralTowerPart()
        buildRoofSupportsPart()
        buildCarouselHorsesPart()
        buildOceanRoofPart()
        buildOceanFasciaPart()
        buildRoofDecorationsPart()
        buildRoofLightsPart()
        buildOuterFencePart()

        player.say("海洋總動員建造完成")
    }

    /**
     * 建造圓形底座與旋轉平台
     */
    //% blockId=ocean_carousel_build_base
    //% block="建造海洋總動員底座平台"
    //% weight=29
    export function buildBase(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildCircularBasePart()
    }

    /**
     * 建造中央控制塔
     */
    //% blockId=ocean_carousel_build_tower
    //% block="建造海洋總動員中央塔"
    //% weight=28
    export function buildTower(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildCentralTowerPart()
    }

    /**
     * 建造屋頂支柱與鋼架
     */
    //% blockId=ocean_carousel_build_supports
    //% block="建造海洋總動員屋頂支架"
    //% weight=27
    export function buildSupports(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildRoofSupportsPart()
    }

    /**
     * 建造全部木馬
     */
    //% blockId=ocean_carousel_build_horses
    //% block="建造海洋總動員全部木馬"
    //% weight=26
    export function buildHorses(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildCarouselHorsesPart()
    }

    /**
     * 建造海洋圓頂
     */
    //% blockId=ocean_carousel_build_roof
    //% block="建造海洋總動員圓形屋頂"
    //% weight=25
    export function buildRoof(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildOceanRoofPart()
    }

    /**
     * 建造海洋波浪側板
     */
    //% blockId=ocean_carousel_build_fascia
    //% block="建造海洋總動員屋頂側板"
    //% weight=24
    export function buildFascia(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildOceanFasciaPart()
    }

    /**
     * 建造貝殼與珍珠裝飾
     */
    //% blockId=ocean_carousel_build_decorations
    //% block="建造海洋總動員屋頂裝飾"
    //% weight=23
    export function buildDecorations(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildRoofDecorationsPart()
    }

    /**
     * 建造外圍安全欄杆
     */
    //% blockId=ocean_carousel_build_fence
    //% block="建造海洋總動員安全欄杆"
    //% weight=22
    export function buildFence(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildOuterFencePart()
    }

    /**
     * 建造入口道路
     */
    //% blockId=ocean_carousel_build_entrance
    //% block="建造海洋總動員入口道路"
    //% weight=21
    export function buildEntrance(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildEntrancePathPart()
    }

    /**
     * 建造屋頂燈光
     */
    //% blockId=ocean_carousel_build_lights
    //% block="建造海洋總動員屋頂燈光"
    //% weight=20
    export function buildLights(): void {
        ensureOrigin()
        updateCalculatedValues()
        buildRoofLightsPart()
    }

    function clamp(
        value: number,
        minimum: number,
        maximum: number
    ): number {
        if (value < minimum) {
            return minimum
        }

        if (value > maximum) {
            return maximum
        }

        return value
    }

    function makeOdd(value: number): number {
        if (value % 2 == 0) {
            return value + 1
        }

        return value
    }

    function makeOddInRange(
        value: number,
        minimum: number,
        maximum: number
    ): number {
        let result = clamp(
            Math.round(value),
            minimum,
            maximum
        )

        if (result % 2 == 0) {
            if (result + 1 <= maximum) {
                result += 1
            } else if (result - 1 >= minimum) {
                result -= 1
            }
        }

        return result
    }

    function ensureOrigin(): void {
        if (!originReady) {
            setOrigin()
        }
    }

    function updateCalculatedValues(): void {
        circleMinX =
            0 - Math.floor(diameterSetting / 2)
        circleMaxX =
            circleMinX + diameterSetting - 1
        circleMinZ = frontDistanceSetting
        circleMaxZ =
            circleMinZ + diameterSetting - 1

        carouselCenterX =
            (circleMinX + circleMaxX) / 2
        carouselCenterZ =
            (circleMinZ + circleMaxZ) / 2

        towerX = Math.round(carouselCenterX)
        towerZ = Math.round(carouselCenterZ)

        outerRadius =
            diameterSetting / 2 - 0.5
        platformRadius =
            outerRadius - platformInsetSetting

        if (platformRadius < 3) {
            platformRadius = 3
        }

        // 內部座標會由 W() 統一向上平移 buildYOffset，
        // 因此最高內部 Y 同步扣除 offset，讓「總高度」設定維持原本意義。
        maximumY = totalHeightSetting - 1 - buildYOffset
        roofEdgeY =
            Math.max(8, maximumY - 4)

        if (roofEdgeY > maximumY - 1) {
            roofEdgeY = maximumY - 1
        }

        supportTopY = roofEdgeY - 1

        let supportMaximum =
            Math.floor(outerRadius - 2)

        if (supportMaximum < 6) {
            supportMaximum = 6
        }

        supportRadiusSetting = clamp(
            supportRadiusSetting,
            6,
            supportMaximum
        )

        let horseMaximum =
            supportRadiusSetting - 2

        if (horseMaximum < 4) {
            horseMaximum = 4
        }

        horseRadiusSetting = clamp(
            horseRadiusSetting,
            4,
            horseMaximum
        )

        let poleMinimum =
            horseBaseYSetting + 4

        if (poleMinimum > supportTopY) {
            poleMinimum = supportTopY
        }

        horsePoleTopSetting = clamp(
            horsePoleTopSetting,
            poleMinimum,
            supportTopY
        )

        let entranceMaximum =
            diameterSetting - 10

        if (entranceMaximum < 6) {
            entranceMaximum = 6
        }

        entranceWidthSetting = clamp(
            entranceWidthSetting,
            6,
            entranceMaximum
        )
    }

    function W(
        x: number,
        y: number,
        z: number
    ): Position {
        return world(
            originX + x,
            originY + y + buildYOffset,
            originZ + z
        )
    }

    function clearArea(): void {
        // 只清除玩家相對 Y=1 以上的空間。
        // 玩家相對 Y=0 與所有地下方塊完全不清除，
        // 因此不會向下挖空，也不會把建築外圍地面挖成方形坑。
        //
        // 本程式內部 W() 會把 Y 統一 +2：
        // W(..., -1, ...) = 玩家相對 Y=1。
        for (
            let z = 0 - entranceLengthSetting - 2;
            z <= circleMaxZ + 3;
            z++
        ) {
            blocks.fill(
                AIR,
                W(circleMinX - 3, -1, z),
                W(
                    circleMaxX + 3,
                    maximumY + 3,
                    z
                ),
                FillOperation.Replace
            )
        }
    }

    function fillCircleLayer(
        y: number,
        radius: number,
        material: number
    ): void {
        for (
            let z = circleMinZ - 1;
            z <= circleMaxZ + 1;
            z++
        ) {
            let dz = z - carouselCenterZ
            let remaining =
                radius * radius - dz * dz

            if (remaining >= 0) {
                let halfWidth =
                    Math.sqrt(remaining)
                let startX =
                    Math.ceil(
                        carouselCenterX - halfWidth
                    )
                let endX =
                    Math.floor(
                        carouselCenterX + halfWidth
                    )

                blocks.fill(
                    material,
                    W(startX, y, z),
                    W(endX, y, z),
                    FillOperation.Replace
                )
            }
        }
    }

    function fillCircleRing(
        y: number,
        outerRingRadius: number,
        innerRingRadius: number,
        material: number
    ): void {
        if (outerRingRadius <= 0) {
            return
        }

        if (innerRingRadius < 0) {
            innerRingRadius = 0
        }

        if (innerRingRadius >= outerRingRadius) {
            innerRingRadius = outerRingRadius - 0.5
        }

        for (
            let z = circleMinZ - 1;
            z <= circleMaxZ + 1;
            z++
        ) {
            let dz = z - carouselCenterZ
            let outerRemaining =
                outerRingRadius *
                outerRingRadius -
                dz * dz

            if (outerRemaining >= 0) {
                let outerHalf =
                    Math.sqrt(outerRemaining)
                let outerStartX =
                    Math.ceil(
                        carouselCenterX -
                        outerHalf
                    )
                let outerEndX =
                    Math.floor(
                        carouselCenterX +
                        outerHalf
                    )

                let hasInnerGap = false
                let innerStartX = 0
                let innerEndX = -1

                if (innerRingRadius > 0) {
                    let innerRemaining =
                        innerRingRadius *
                        innerRingRadius -
                        dz * dz

                    if (innerRemaining >= 0) {
                        let innerHalf =
                            Math.sqrt(innerRemaining)

                        innerStartX =
                            Math.ceil(
                                carouselCenterX -
                                innerHalf
                            )
                        innerEndX =
                            Math.floor(
                                carouselCenterX +
                                innerHalf
                            )

                        if (
                            innerStartX <= innerEndX
                        ) {
                            hasInnerGap = true
                        }
                    }
                }

                if (!hasInnerGap) {
                    blocks.fill(
                        material,
                        W(outerStartX, y, z),
                        W(outerEndX, y, z),
                        FillOperation.Replace
                    )
                } else {
                    if (
                        outerStartX <=
                        innerStartX - 1
                    ) {
                        blocks.fill(
                            material,
                            W(
                                outerStartX,
                                y,
                                z
                            ),
                            W(
                                innerStartX - 1,
                                y,
                                z
                            ),
                            FillOperation.Replace
                        )
                    }

                    if (
                        innerEndX + 1 <=
                        outerEndX
                    ) {
                        blocks.fill(
                            material,
                            W(
                                innerEndX + 1,
                                y,
                                z
                            ),
                            W(
                                outerEndX,
                                y,
                                z
                            ),
                            FillOperation.Replace
                        )
                    }
                }
            }
        }
    }

    function maximum3(
        valueA: number,
        valueB: number,
        valueC: number
    ): number {
        let result = valueA

        if (valueB > result) {
            result = valueB
        }

        if (valueC > result) {
            result = valueC
        }

        return result
    }

    function buildLine(
        material: number,
        x1: number,
        y1: number,
        z1: number,
        x2: number,
        y2: number,
        z2: number,
        thickness: number
    ): void {
        let differenceX = Math.abs(x2 - x1)
        let differenceY = Math.abs(y2 - y1)
        let differenceZ = Math.abs(z2 - z1)
        let steps = maximum3(
            differenceX,
            differenceY,
            differenceZ
        )

        if (steps < 1) {
            steps = 1
        }

        for (
            let step = 0;
            step <= steps;
            step++
        ) {
            let currentX = Math.round(
                x1 + (x2 - x1) * step / steps
            )
            let currentY = Math.round(
                y1 + (y2 - y1) * step / steps
            )
            let currentZ = Math.round(
                z1 + (z2 - z1) * step / steps
            )

            blocks.fill(
                material,
                W(currentX, currentY, currentZ),
                W(
                    currentX + thickness - 1,
                    currentY + thickness - 1,
                    currentZ + thickness - 1
                ),
                FillOperation.Replace
            )
        }
    }

    function buildCircularBasePart(): void {
        fillCircleLayer(
            -2,
            outerRadius,
            foundationBlockSetting
        )

        fillCircleLayer(
            -1,
            outerRadius,
            lowerBaseBlockSetting
        )

        fillCircleLayer(
            0,
            platformRadius,
            platformBlockSetting
        )

        fillCircleRing(
            0,
            outerRadius,
            outerRadius - 2,
            outerRingBlockSetting
        )

        let centerRadius =
            Math.max(3, Math.round(outerRadius * 0.26))
        let middleOuter =
            Math.max(6, Math.round(outerRadius * 0.46))
        let middleInner =
            Math.max(4, Math.round(outerRadius * 0.38))
        let trackOuter =
            Math.max(8, Math.round(outerRadius * 0.77))
        let trackInner =
            Math.max(6, Math.round(outerRadius * 0.49))
        let trimOuter =
            Math.max(9, Math.round(outerRadius * 0.85))

        fillCircleLayer(
            0,
            centerRadius,
            centerBlockSetting
        )

        fillCircleRing(
            0,
            middleOuter,
            middleInner,
            middleRingBlockSetting
        )

        fillCircleRing(
            0,
            trackOuter,
            trackInner,
            trackBlockSetting
        )

        fillCircleRing(
            0,
            trimOuter,
            trackOuter,
            trackTrimBlockSetting
        )
    }

    function buildCentralTowerPart(): void {
        let halfWidth = towerHalfWidthSetting
        let bodyTopY =
            Math.min(
                roofEdgeY - 3,
                towerBodyHeightSetting
            )
        let axisStartY = bodyTopY + 1
        let axisEndY =
            Math.min(
                maximumY - 2,
                axisStartY +
                towerAxisHeightSetting - 1
            )

        blocks.fill(
            towerBaseBlockSetting,
            W(
                towerX - halfWidth,
                0,
                towerZ - halfWidth
            ),
            W(
                towerX + halfWidth,
                1,
                towerZ + halfWidth
            ),
            FillOperation.Replace
        )

        blocks.fill(
            towerBodyBlockSetting,
            W(
                towerX - halfWidth + 1,
                2,
                towerZ - halfWidth + 1
            ),
            W(
                towerX + halfWidth - 1,
                bodyTopY,
                towerZ + halfWidth - 1
            ),
            FillOperation.Replace
        )

        let windowBottom = 3
        let windowTop =
            Math.max(
                windowBottom,
                bodyTopY - 1
            )

        blocks.fill(
            towerWindowBlockSetting,
            W(
                towerX - 1,
                windowBottom,
                towerZ - halfWidth
            ),
            W(
                towerX + 1,
                windowTop,
                towerZ - halfWidth
            ),
            FillOperation.Replace
        )

        blocks.fill(
            towerWindowBlockSetting,
            W(
                towerX - 1,
                windowBottom,
                towerZ + halfWidth
            ),
            W(
                towerX + 1,
                windowTop,
                towerZ + halfWidth
            ),
            FillOperation.Replace
        )

        blocks.fill(
            towerWindowBlockSetting,
            W(
                towerX - halfWidth,
                windowBottom,
                towerZ - 1
            ),
            W(
                towerX - halfWidth,
                windowTop,
                towerZ + 1
            ),
            FillOperation.Replace
        )

        blocks.fill(
            towerWindowBlockSetting,
            W(
                towerX + halfWidth,
                windowBottom,
                towerZ - 1
            ),
            W(
                towerX + halfWidth,
                windowTop,
                towerZ + 1
            ),
            FillOperation.Replace
        )

        blocks.fill(
            towerTopBlockSetting,
            W(
                towerX - halfWidth,
                bodyTopY,
                towerZ - halfWidth
            ),
            W(
                towerX + halfWidth,
                bodyTopY + 1,
                towerZ + halfWidth
            ),
            FillOperation.Replace
        )

        blocks.fill(
            towerAxisBlockSetting,
            W(
                towerX - 1,
                axisStartY,
                towerZ - 1
            ),
            W(
                towerX + 1,
                axisEndY,
                towerZ + 1
            ),
            FillOperation.Replace
        )

        let accentY =
            Math.round(
                (axisStartY + axisEndY) / 2
            )

        blocks.fill(
            towerAccentBlockSetting,
            W(
                towerX - 1,
                accentY,
                towerZ - 1
            ),
            W(
                towerX + 1,
                Math.min(axisEndY, accentY + 1),
                towerZ + 1
            ),
            FillOperation.Replace
        )
    }

    function getRoofY(
        x: number,
        z: number
    ): number {
        let dx = x - carouselCenterX
        let dz = z - carouselCenterZ
        let distance =
            Math.sqrt(dx * dx + dz * dz)

        if (distance > outerRadius) {
            return 0
        }

        let heightRatio =
            1 - distance / outerRadius
        let roofY =
            roofEdgeY +
            Math.round(
                heightRatio *
                (maximumY - roofEdgeY)
            )

        if (roofY < roofEdgeY) {
            roofY = roofEdgeY
        }

        if (roofY > maximumY) {
            roofY = maximumY
        }

        return roofY
    }

    function buildOceanRoofPart(): void {
        for (
            let x = circleMinX;
            x <= circleMaxX;
            x++
        ) {
            for (
                let z = circleMinZ;
                z <= circleMaxZ;
                z++
            ) {
                let dx = x - carouselCenterX
                let dz = z - carouselCenterZ
                let distanceSquared =
                    dx * dx + dz * dz

                if (
                    distanceSquared <=
                    outerRadius * outerRadius
                ) {
                    let roofY = getRoofY(x, z)
                    let roofMaterial =
                        roofMainBlockSetting

                    if (
                        (
                            Math.abs(x - towerX) +
                            Math.abs(z - towerZ)
                        ) % 8 <= 1
                    ) {
                        roofMaterial =
                            roofPatternBlockSetting
                    }

                    blocks.fill(
                        roofMaterial,
                        W(x, roofY, z),
                        W(x, roofY, z),
                        FillOperation.Replace
                    )

                    blocks.fill(
                        roofLowerBlockSetting,
                        W(x, roofY - 1, z),
                        W(x, roofY - 1, z),
                        FillOperation.Replace
                    )
                }
            }
        }

        blocks.fill(
            roofLightBlockSetting,
            W(towerX, maximumY, towerZ),
            W(towerX, maximumY, towerZ),
            FillOperation.Replace
        )
    }

    function buildOceanFasciaPart(): void {
        fillCircleRing(
            roofEdgeY - 1,
            outerRadius,
            outerRadius - 2.2,
            fasciaTrimBlockSetting
        )

        fillCircleRing(
            roofEdgeY,
            outerRadius,
            outerRadius - 2.2,
            fasciaMainBlockSetting
        )

        fillCircleRing(
            roofEdgeY + 1,
            outerRadius,
            outerRadius - 2,
            fasciaAccentBlockSetting
        )

        fillCircleRing(
            roofEdgeY + 2,
            outerRadius - 0.5,
            outerRadius - 1.5,
            fasciaTrimBlockSetting
        )
    }

    function buildRoofDecorationsPart(): void {
        for (
            let angle = 0;
            angle < 360;
            angle += 30
        ) {
            let radians =
                angle * 3.1415926 / 180
            let decorationRadius =
                outerRadius - 1
            let decorationX =
                Math.round(
                    carouselCenterX +
                    Math.cos(radians) *
                    decorationRadius
                )
            let decorationZ =
                Math.round(
                    carouselCenterZ +
                    Math.sin(radians) *
                    decorationRadius
                )

            if (angle % 60 == 0) {
                blocks.fill(
                    shellBlockSetting,
                    W(
                        decorationX - 1,
                        roofEdgeY + 2,
                        decorationZ
                    ),
                    W(
                        decorationX + 1,
                        Math.min(
                            maximumY,
                            roofEdgeY + 3
                        ),
                        decorationZ
                    ),
                    FillOperation.Replace
                )
            } else {
                blocks.fill(
                    pearlBlockSetting,
                    W(
                        decorationX,
                        roofEdgeY + 1,
                        decorationZ
                    ),
                    W(
                        decorationX,
                        roofEdgeY + 1,
                        decorationZ
                    ),
                    FillOperation.Replace
                )
            }
        }
    }

    function buildRoofSupportsPart(): void {
        for (
            let angle = 0;
            angle < 360;
            angle += 24
        ) {
            let radians =
                angle * 3.1415926 / 180
            let poleX =
                Math.round(
                    carouselCenterX +
                    Math.cos(radians) *
                    supportRadiusSetting
                )
            let poleZ =
                Math.round(
                    carouselCenterZ +
                    Math.sin(radians) *
                    supportRadiusSetting
                )

            blocks.fill(
                supportPoleBlockSetting,
                W(poleX, 1, poleZ),
                W(
                    poleX,
                    supportTopY,
                    poleZ
                ),
                FillOperation.Replace
            )

            buildLine(
                supportBeamBlockSetting,
                towerX,
                supportTopY,
                towerZ,
                poleX,
                supportTopY,
                poleZ,
                1
            )

            blocks.fill(
                supportLightBlockSetting,
                W(
                    poleX,
                    supportTopY,
                    poleZ
                ),
                W(
                    poleX,
                    supportTopY,
                    poleZ
                ),
                FillOperation.Replace
            )
        }

        fillCircleRing(
            supportTopY,
            supportRadiusSetting + 0.5,
            supportRadiusSetting - 0.5,
            supportRingBlockSetting
        )
    }

    function getHorseColor(
        horseIndex: number
    ): number {
        let colorIndex = horseIndex % 3

        if (colorIndex == 0) {
            return horsePrimaryBlockSetting
        }

        if (colorIndex == 1) {
            return horseSecondaryBlockSetting
        }

        return horseThirdBlockSetting
    }

    function buildSmallHorse(
        horseX: number,
        horseZ: number,
        horseY: number,
        horseColor: number,
        alongX: boolean,
        direction: number
    ): void {
        blocks.fill(
            horsePoleBlockSetting,
            W(horseX, 1, horseZ),
            W(
                horseX,
                horsePoleTopSetting,
                horseZ
            ),
            FillOperation.Replace
        )

        let halfLength =
            Math.floor(horseLengthSetting / 2)
        let bodyTopY =
            horseY +
            horseBodyHeightSetting - 1
        let neckTopY =
            bodyTopY + 1
        let headTopY =
            neckTopY + 1

        if (alongX) {
            blocks.fill(
                horseColor,
                W(
                    horseX - halfLength,
                    horseY,
                    horseZ
                ),
                W(
                    horseX + halfLength,
                    bodyTopY,
                    horseZ
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX +
                    direction * halfLength,
                    bodyTopY,
                    horseZ
                ),
                W(
                    horseX +
                    direction * halfLength,
                    neckTopY,
                    horseZ
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX +
                    direction *
                    (halfLength + 1),
                    neckTopY,
                    horseZ
                ),
                W(
                    horseX +
                    direction *
                    (halfLength + 1),
                    headTopY,
                    horseZ
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX +
                    direction * halfLength,
                    horseY - 1,
                    horseZ
                ),
                W(
                    horseX +
                    direction * halfLength,
                    horseY - 1,
                    horseZ
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX -
                    direction * halfLength,
                    horseY - 1,
                    horseZ
                ),
                W(
                    horseX -
                    direction * halfLength,
                    horseY - 1,
                    horseZ
                ),
                FillOperation.Replace
            )
        } else {
            blocks.fill(
                horseColor,
                W(
                    horseX,
                    horseY,
                    horseZ - halfLength
                ),
                W(
                    horseX,
                    bodyTopY,
                    horseZ + halfLength
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX,
                    bodyTopY,
                    horseZ +
                    direction * halfLength
                ),
                W(
                    horseX,
                    neckTopY,
                    horseZ +
                    direction * halfLength
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX,
                    neckTopY,
                    horseZ +
                    direction *
                    (halfLength + 1)
                ),
                W(
                    horseX,
                    headTopY,
                    horseZ +
                    direction *
                    (halfLength + 1)
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX,
                    horseY - 1,
                    horseZ +
                    direction * halfLength
                ),
                W(
                    horseX,
                    horseY - 1,
                    horseZ +
                    direction * halfLength
                ),
                FillOperation.Replace
            )

            blocks.fill(
                horseColor,
                W(
                    horseX,
                    horseY - 1,
                    horseZ -
                    direction * halfLength
                ),
                W(
                    horseX,
                    horseY - 1,
                    horseZ -
                    direction * halfLength
                ),
                FillOperation.Replace
            )
        }

        blocks.fill(
            saddleBlockSetting,
            W(
                horseX,
                bodyTopY + 1,
                horseZ
            ),
            W(
                horseX,
                bodyTopY + 1,
                horseZ
            ),
            FillOperation.Replace
        )
    }

    function buildCarouselHorsesPart(): void {
        for (
            let index = 0;
            index < horseCountSetting;
            index++
        ) {
            let angle =
                index * 360 / horseCountSetting
            let radians =
                angle * 3.1415926 / 180
            let horseX =
                Math.round(
                    carouselCenterX +
                    Math.cos(radians) *
                    horseRadiusSetting
                )
            let horseZ =
                Math.round(
                    carouselCenterZ +
                    Math.sin(radians) *
                    horseRadiusSetting
                )
            let horseY =
                horseBaseYSetting +
                index % 2
            let tangentX =
                -Math.sin(radians)
            let tangentZ =
                Math.cos(radians)
            let alongX =
                Math.abs(tangentX) >=
                Math.abs(tangentZ)
            let direction = 1

            if (alongX) {
                if (tangentX < 0) {
                    direction = -1
                }
            } else {
                if (tangentZ < 0) {
                    direction = -1
                }
            }

            buildSmallHorse(
                horseX,
                horseZ,
                horseY,
                getHorseColor(index),
                alongX,
                direction
            )
        }
    }

    function buildOuterFencePart(): void {
        let fenceRadius =
            outerRadius - 0.5

        fillCircleRing(
            1,
            outerRadius,
            outerRadius - 0.8,
            fenceBlockSetting
        )

        fillCircleRing(
            fenceHeightSetting,
            outerRadius,
            outerRadius - 0.8,
            fenceBlockSetting
        )

        for (
            let angle = 0;
            angle < 360;
            angle += 10
        ) {
            let radians =
                angle * 3.1415926 / 180
            let fenceX =
                Math.round(
                    carouselCenterX +
                    Math.cos(radians) *
                    fenceRadius
                )
            let fenceZ =
                Math.round(
                    carouselCenterZ +
                    Math.sin(radians) *
                    fenceRadius
                )

            blocks.fill(
                fenceBlockSetting,
                W(fenceX, 1, fenceZ),
                W(
                    fenceX,
                    fenceHeightSetting,
                    fenceZ
                ),
                FillOperation.Replace
            )
        }

        let entranceHalf =
            Math.floor(entranceWidthSetting / 2)

        blocks.fill(
            AIR,
            W(
                towerX - entranceHalf,
                1,
                circleMinZ - 1
            ),
            W(
                towerX + entranceHalf - 1,
                fenceHeightSetting + 1,
                circleMinZ + 2
            ),
            FillOperation.Replace
        )

        blocks.fill(
            entrancePostBlockSetting,
            W(
                towerX - entranceHalf - 1,
                0,
                circleMinZ
            ),
            W(
                towerX - entranceHalf - 1,
                fenceHeightSetting + 1,
                circleMinZ
            ),
            FillOperation.Replace
        )

        blocks.fill(
            entrancePostBlockSetting,
            W(
                towerX + entranceHalf,
                0,
                circleMinZ
            ),
            W(
                towerX + entranceHalf,
                fenceHeightSetting + 1,
                circleMinZ
            ),
            FillOperation.Replace
        )

        blocks.fill(
            entranceCrossbarBlockSetting,
            W(
                towerX - entranceHalf - 1,
                fenceHeightSetting + 1,
                circleMinZ
            ),
            W(
                towerX + entranceHalf,
                fenceHeightSetting + 1,
                circleMinZ
            ),
            FillOperation.Replace
        )
    }

    function buildEntrancePathPart(): void {
        let entranceHalf =
            Math.floor(entranceWidthSetting / 2)
        let safeEntranceLength =
            Math.max(1, entranceLengthSetting)
        let pathStartZ =
            circleMinZ - safeEntranceLength
        let pathEndZ = circleMinZ

        blocks.fill(
            pathBaseBlockSetting,
            W(
                towerX - entranceHalf,
                -2,
                pathStartZ
            ),
            W(
                towerX + entranceHalf - 1,
                -2,
                pathEndZ
            ),
            FillOperation.Replace
        )

        blocks.fill(
            pathSurfaceBlockSetting,
            W(
                towerX - entranceHalf,
                -1,
                pathStartZ
            ),
            W(
                towerX + entranceHalf - 1,
                -1,
                pathEndZ
            ),
            FillOperation.Replace
        )

        blocks.fill(
            pathGuideBlockSetting,
            W(
                towerX - 1,
                -1,
                pathStartZ
            ),
            W(
                towerX,
                -1,
                pathEndZ
            ),
            FillOperation.Replace
        )
    }

    function buildRoofLightsPart(): void {
        let lightRadius =
            Math.max(
                4,
                Math.round(outerRadius * 0.52)
            )

        for (
            let angle = 0;
            angle < 360;
            angle += 30
        ) {
            let radians =
                angle * 3.1415926 / 180
            let lightX =
                Math.round(
                    carouselCenterX +
                    Math.cos(radians) *
                    lightRadius
                )
            let lightZ =
                Math.round(
                    carouselCenterZ +
                    Math.sin(radians) *
                    lightRadius
                )

            blocks.fill(
                roofLightBlockSetting,
                W(
                    lightX,
                    supportTopY,
                    lightZ
                ),
                W(
                    lightX,
                    supportTopY,
                    lightZ
                ),
                FillOperation.Replace
            )
        }
    }
}
