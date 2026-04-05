// with 'props' we can pass data to the component and use it in the JSX
export const PropsExample = (props) => {
    return (
        <div>   
            <h3>Title: {props.title}</h3>
            <p>Price: ${props.price}</p>
            <p>In stock: {props.inStock ? "Yes" : "No"}</p>
            <p>Category: {props.categories.join(", ")}</p>
        </div>
    )
}

// we can also destructure the props in the function parameter to make it cleaner
export const PropsDestructure = ({title, price, inStock, categories}) => {
    return (
        <div>   
            <h3>Title: {title}</h3>
            <p>Price: ${price}</p>
            <p>In stock: {inStock ? "Yes" : "No"}</p>
            <p>Category: {categories.join(", ")}</p>
        </div>
    )
}

// we can also set default values for the props in case they are not passed to the component
export const PropsDefaultValue = ({title = "Default Product", price = 0, inStock = false, categories = ["Product1", "Product2"]}) => {
    return (
        <div>   
            <h3>Title: {title}</h3>
            <p>Price: ${price}</p>
            <p>In stock: {inStock ? "Yes" : "No"}</p>
            <p>Category: {categories.join(", ")}</p>
        </div>
    )
}

// we can also pass props using the spread operator to make it cleaner when we have many props to pass
export const PropsWithSpreadOperator = (props) => {
    return ( 
        <div>   
            <h3>Passing Props using Spread Operator</h3>
            <PropsDestructure {...props} />
        </div>
    )
}

// we can also use the rest operator to pass the remaining props to the child component 
// when we want to override some props and pass the rest as it is
export const PropsWithRestOperator = ({title, ...restProps}) => {
    return ( 
        <div>   
            <h3>Passing Props using Rest Operator</h3>
            <PropsDestructure title={title} {...restProps} />
        </div>
    )
}

// we can also pass JSX as children to the component and render it in the component using props.children
// this is useful when we want to pass nested content to the component and render it in the component using props.children
// we can also use this pattern to create reusable components that can accept any content like text, multiple elements,
// other components or even nothing at all as children and render it in the component using props.children

export const PropsJSXasChildren = ({title, children}) => {
    return (
        <div className="product-card">  
            <h3>Title: {title}</h3>
            
            <div className="product-details">
                Nested content using props.children
                {children}
            </div>
        </div>
    )
}