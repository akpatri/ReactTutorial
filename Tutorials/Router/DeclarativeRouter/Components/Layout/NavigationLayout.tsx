import style from '../../css/NavigationLayout.module.css'
export default function NavigationLayout(props:any){
    console.log(style.main)  //_main_1hoc1_13
    
    return (
        <div className={`${style.main} `}> {/**style.main converted to NavigationLayout */}
            {props.children}
        </div>
    )
}