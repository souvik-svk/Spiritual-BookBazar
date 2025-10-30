import React from "react";
 export default function Sort({ sortOrder, setSortOrder}){
    return(
        <div className="sort">
            <label> Sort by price:</label>
            <select value ={sortOrder} onChange={(e)=>setSortOrder(e.target.value)}>
<option value="none"> None</option> 
<option value="low"> Low to High</option> 
<option value="high"> High to Low</option> 
            </select>
        </div>
    );
 }