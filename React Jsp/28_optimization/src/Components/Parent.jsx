import React, { useCallback, useMemo, useState } from 'react'
import Display from './Display';
import Button from './Button';

function Parent() {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(10);

    const handleCount1 = useCallback(() => {
        setCount1(prev => prev + 1)
    }, [count1])

    const handleCount2 = useCallback(() => {
        setCount2(prev => prev + 10)
    }, [count2])

    const isEvenOdd = useMemo(()=>{
        let i = 0 ;
        while(i<2000000000) i++ ;
        return count1 % 2 === 0 
    },[count1])


    return (
        <>
            <section className="container-fluid">
                <h1>Parent Component</h1>
                <p className='text-warning'>{isEvenOdd?'Even':'Odd'}</p>
                <Display value={count1} title={'count 1'} />
                <Button handleCount={handleCount1} > count 1 </Button>
                <Display value={count2} title={'count 2'} />
                <Button handleCount={handleCount2} > count 2 </Button>
            </section>
        </>
    )
}

export default Parent