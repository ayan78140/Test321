
import useSWR from 'swr'
import {useRouter} from 'next/router'
const fetcher = (url)=> fetch(url).then(r=>r.json())

export default function Restaurant(){
  const router = useRouter()
  const {id} = router.query
  const {data, error} = useSWR(id ? '/api/restaurants/'+id : null, fetcher)
  if(error) return <div>Failed</div>
  if(!data) return <div>Loading...</div>
  const {restaurant, menu} = data
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <a href="/">← Back</a>
      <h1>{restaurant.name}</h1>
      <p style={{color:'#666'}}>{restaurant.cuisines.join(', ')}</p>
      <div style={{display:'flex', gap:20, marginTop:12}}>
        <div style={{flex:1}}>
          <img src={restaurant.cover_image} style={{width:'100%', height:300, objectFit:'cover', borderRadius:8}} />
          <h3 style={{marginTop:10}}>Menu</h3>
          {menu.map(item=> (
            <div key={item.id} style={{border:'1px solid #eee', padding:10, borderRadius:8, marginTop:8}}>
              <strong>{item.name}</strong>
              <div style={{color:'#666'}}>₹{item.price/100}</div>
              <p style={{fontSize:13}}>{item.description}</p>
            </div>
          ))}
        </div>
        <div style={{width:320}}>
          <div style={{position:'sticky', top:20}}>
            <h3>Cart (Demo)</h3><p>Checkout & payments not wired in demo.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
