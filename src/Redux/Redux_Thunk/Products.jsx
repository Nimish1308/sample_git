import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProduct } from './action';
import { Button, Card } from 'react-bootstrap';

const Products = () => {
    const { loading, products, error } = useSelector((state) => state.productState);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProduct())
    }, [dispatch])

    if (loading) return (<h1>Loading Data....</h1>)
    if (error) return (<h1>Error:{error}</h1>)
    return (
        <>
            {
                products.map((item, i) => (
                    <Card style={{ width: '18rem' ,float:'left'}} key={i}>
                        <Card.Img variant="top" src={item.image} />
                        <Card.Body>
                            <Card.Title>{item.title}</Card.Title>
                            <Card.Text>
                                {item.description}
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                ))
            }
        </>
    )
}

export default Products
