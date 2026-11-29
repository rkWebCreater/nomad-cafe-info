<!-- トップページ -->
<template>
  <div class="min-h-screen">

    <indexLoadingScreen />
    <indexFV/> 

    <!-- カフェスライダーセクション -->
    <div class="cafe-cards-section  mx-auto" id="nowOpenCafe">
  
      <h2 class="cafe-cards-ttl tracking-wider mb-5">現在営業中のカフェ</h2>
    
      <!-- 営業中のカフェをCafeSliderで表示 <ClientOnly> でopenCafesの箇所を囲むことでブラウザ側とサーバー側での描画の差異を解消 -->
      <ClientOnly>
        <CafeSlider 
          :allCafes="openCafes"
          state-key="home-open-cafes" 
          class="h-full" />
      </ClientOnly>

      <img src="/images/slider/bg/cafe_table-bg.webp" alt="カフェのテーブル">
    
    </div>
    
   <!-- エリアから探す -->
   <indexCafeAreas />

   <!-- タグから探す -->
   <div id="cafeTag"></div>
   <TagSection />

   <!-- 新着おすすめカフェ -->
   <indexNewCafes />
  
  </div>
</template>
<script setup>
//  composables/useCafe.ts から全カフェデータと営業時間判定関数を呼び出す（個別 import 不要！）
const { allCafes, checkIfOpen } = useCafe()
// 曜日配列（営業日判定用）
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const openCafes = computed(() => {

  // ページ読み込み時に、現在営業中のカフェを取得する
  const today = WEEKDAYS[new Date().getDay()]
  // 営業中のカフェ(営業時間、営業日)をフィルタリングして返す
  return allCafes.value.filter(cafe => checkIfOpen(cafe.businessHours) && !cafe.closedDays?.includes(today))

})

</script>
<style scoped>
/*PC、SP共通 */
.cafe-cards-section{ 
                     position: relative;
                     width:100% ;

           .cafe-cards-ttl{
                  color:var(--text-color);
                  font-size:20px;
                  text-align: center;
                  padding: 30px 10px 10px 10px;

           }
           img{
               width: 200px;
               position: sticky;
               left: -80px;
               bottom: -70px;
               filter: drop-shadow(5px 4px 1px black);
           }
           
}
@media (min-width:769px){
  .cafe-cards-section{
                       max-width: 1200px;
                       padding: 20px ;
                       margin-bottom:120px ; 

        .cafe-cards-ttl{
                        font-size:25px ; 
                        text-align: center ;
                        padding: 30px 0 0 0 ;
                        margin-bottom: 40px ;
        }
        img{
              width:400px;
              left: 75%;
              
        }
     }
 
}
</style>
