function List() {

  let someFruits = ["banana", "apple", "pear", "tomato", "banana"]

  // let someJSXElements = someFruits.map((eachFruit) => {
  //   return (
  //     <li>{eachFruit}</li>
  //   )
  // })
  // console.log(someJSXElements)

  // let someJSXElements = [<li>banana</li>, <li>apple</li>, <li>pear</li>, <li>tomato</li>]

  return (
    <div>
      
        <h2>Lists</h2>

        {/* <ul>{someJSXElements}</ul> */}

        <ul>
          {someFruits.map((fruit, i) => {
            return (
              <div key={i}>
                <p>{fruit}</p>
                <span>....</span>
              </div>
            )
          })}

          {/* {someFruits.map((fruit) => <li>{fruit}</li>)} */}

        </ul>


    </div>
  )
}
export default List