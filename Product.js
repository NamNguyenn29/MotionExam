import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot, setDoc, updateDoc } from '@react-native-firebase/firestore';
import axios from 'axios';
import React, { useState ,useEffect} from 'react';
import { Alert, Button, FlatList, Image, StyleSheet, TextInput, View,Text } from 'react-native';

const db = getFirestore();

const Product = () => {

    const [products,setProducts] = useState([]);
    const [name,setName] = useState('');
    const [category,setCategory] = useState('');
    const [price,setPrice] = useState('');
    const [stock,setStock] = useState('');
    const [image,setImage] = useState('');
    const [editId,setEditID] = useState('');
    const [search,setSearch] = useState('');

    const [temp,setTemp] = useState([]);

     useEffect(() => {
        const unsub = onSnapshot(
            collection(db,'products'),(snapshot => {
                const data = snapshot.docs.map(item => ({
                    id : item.id,
                    ...item.data(),
                }))
                setProducts(data);
            })
        )
            return () => unsub();
    },[]) 

    const fetchData = () => {
        axios
        .get("https://files.eiu.io.vn/products_exam_1000.json")
         .then((response) => {
            console.log(response.data);
            setTemp(response.data);
        })
        .catch((error) => {
            console.error(error);
        })
        .finally(() => {
            console.log("Request completed");
            Alert.alert("Fetch complete")
        });
    }

  
    const addProduct = () => {

        temp.forEach(async element => {
            await setDoc(
            collection(db,'products',element.id),{
                name : element.name,
                category : element.category,
                price : element.price,
                stock : element.stock,
                image : element.image,
            }
        )
        });
        
    }

    const validate = () => {
        if(
            name.trim() === '' || 
            price.trim() === '' || 
            category.trim() === '' ||
            stock.trim() === '' ||
            image.trim() === '' 
        ) {
            Alert.alert("Error","Invalid Field")
            return false;
        }
        return true;
    }

    const clearForm = () => {
        setStock('');
        setPrice('');
    }

    const updateProduct = async () => {
        if(!validate) {
            return;
        }
        await updateDoc(doc(db,'products',editId),{
            price : price,
            stock : stock,
        })

        clearForm();
    }

    const deleteProduct = (itemId) => {
        Alert.alert("Confirm","Are you sure? ",[
            {
                text : "Cancel",
            },{
                text : "Delete" ,
                onPress : async() =>  await deleteDoc(doc(db,'products',itemId))
            }
        ])
    } 

    const searchProuct = products.filter(item =>
        (name.toLowerCase() || '').includes(search.toLowerCase())
    )

    const renderItem = ({item}) => {
        return <View style={style.product}>
            <Image source={{uri : item.image}} style={{ width : 50,height : 50}}/>
            <View>
                <Text>{item.name}</Text>
                <Text>{item.category}</Text>
                <Text>{item.price} | {item.stock}</Text>

                <Button title='Edit' onPress={() => updateProduct(item)}/>
                <Button title='Delete' onPress={() => deleteProduct (item.id)}/>
            </View>
        </View>
    }

    return (
        <View style={style.container}>
            <Text>Product Manager</Text>
            <View style={style.buttonGroup}>
                    <Button title='fetch JSON' onPress={fetchData}/>
                    <Button title='Import firestore' onPress={addProduct}/>
            </View>
            <Text>Downloaded : {temp?.length}</Text>

            <TextInput placeholder='Search' value={search} onChangeText={setSearch}/>

            <FlatList
                data={searchProuct}
                renderItem={renderItem}
                keyExtractor={(item => item.id)}
            />
        </View>
    )
    
}

export default Product;

const style = StyleSheet.create({
    container : {
        flex : 1,
        marginTop : 20
    },
    buttonGroup : {
        flexDirection : 'row',
        gap : 10,
    },
    product : {
        flexDirection : 'row',

    }
})