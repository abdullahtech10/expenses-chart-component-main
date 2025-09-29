fetch('data.json')
.then(res => res.json())
.then(data =>{
    console.log(data)

    const chart  = document.querySelector('.chart')

    //find the maximum amount to scale height
    const maxAmount  = Math.max(...data.map(item => item.amount))

    data.forEach(item =>{
        //create wrapper
        const wrapper = document.createElement('div')
        wrapper.classList.add('wrapper')
        //create amount 
        const amount = document.createElement('div')
        amount.classList.add('amount')
        amount.textContent = `$${item.amount}`

        //create bar
        const bar = document.createElement('div')
        bar.classList.add('bar')

        // highest bar

        if(item.amount === maxAmount){
            bar.classList.add('highest')
        }

        //scale height

        bar.style.height = `${(item.amount/ maxAmount) * 100}%`

        //create day
        const day = document.createElement('div')
        day.classList.add('day')
        day.textContent = item.day

        
        
        chart.appendChild(wrapper)
        wrapper.appendChild(bar)
        wrapper.appendChild(day)
        bar.appendChild(amount)
    })



    
})
.catch(err => console.error('error loading json', err)
)