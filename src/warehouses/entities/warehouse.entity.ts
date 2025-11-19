import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, UpdateDateColumn } from "typeorm";

@Entity({name: 'warehouses'})
export class Warehouse {
  @Column({type:'bigint',unsigned:true,width:20,generated:true,primary:true})
  id:number;

  @Column({type:'varchar',length:250,nullable:false,unique:true})
  name:string;

  @Column({type:'tinyint',width:1,nullable:false,default:1,comment:'1 Es activo y 2 inactivo'})
  state:number;

  //@OneToMany(() => ProductWarehouse, (wh) => wh.warehouse)
  //warehouses: ProductWarehouse[];
  
  @CreateDateColumn({name:'created_at',type:'timestamp',precision:6,default: () => 'CURRENT_TIMESTAMP(6)'})
  createdAt:Date;

  @UpdateDateColumn({name:'updated_at',type:'timestamp',precision:6,default: () => 'CURRENT_TIMESTAMP(6)',onUpdate: 'CURRENT_TIMESTAMP(6)'})
  updatedAt:Date;

  @DeleteDateColumn({name:'deleted_at',type:'timestamp'})
  deletedAt:Date;
}
