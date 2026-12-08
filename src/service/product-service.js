import { supabase as db } from "../utils/supabase";

export async function getProductsByCategory() {
    const { data, error } = await db.from('product').select().order('category');
    
    if(error) throw new Error(error.message);

    const productsByCategory = new Map();
    data.forEach(p => {
        if(productsByCategory.has(p.category)) {
            productsByCategory.get(p.category).push(p);
        } else {
            productsByCategory.set(p.category, [p]);
        }
    });

    return productsByCategory;
}

export async function saveProduct(product) {
    const { data, error } = await db.from('product').upsert(product);

    if(error) throw new Error(error.message);

    console.log(data);

    return data;
}

export async function deleteProduct(product) {
    const { error } = await db
        .from('product')
        .delete()
        .eq('id', product.id);
    
    if(error) throw new Error(error.message);
}
