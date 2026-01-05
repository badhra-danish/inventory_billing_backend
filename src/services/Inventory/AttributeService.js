const { Attribute, AttributeValues } = require("../../models/indexModel");
const sequelize = require("../../config/database");
const { where } = require("sequelize");

exports.attributeService = {
  createAttribute: async (attributeData) => {
    const transaction = await sequelize.transaction();
    try {
      const { attributeName, status, attributeValues } = attributeData;
      if (!attributeName && !status && !attributeValues) {
        throw new Error("All Feids Are Required");
      }
      const attribute = await Attribute.create(
        {
          attributeName: attributeName,
          status: status,
        },
        { transaction }
      );

      if (attributeValues && attributeValues.length > 0) {
        const attributeValueData = attributeValues.map((val) => ({
          value: val.value,
          attributeID: attribute.attributeID,
        }));
        await AttributeValues.bulkCreate(attributeValueData, { transaction });
      }

      const attributewithValues = await Attribute.findByPk(
        attribute.attributeID,
        {
          include: [
            {
              model: AttributeValues,
              as: "attributeValues",
              attributes: ["attribute_value_ID", "value"],
            },
          ],
          transaction,
        }
      );
      await transaction.commit();

      return attributewithValues;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
  updateAttribute: async (attributeID, updatedData) => {
    const transaction = await sequelize.transaction();

    try {
      const { attributeName, status, attributeValues } = updatedData;

      const attribute = await Attribute.findByPk(attributeID);
      if (!attribute) throw new Error("Attribute Not Found");

      await attribute.update(
        {
          attributeName: attributeName,
          status: status,
        },
        { transaction }
      );

      if (Array.isArray(attributeValues)) {
        for (const val of attributeValues) {
          if (val.delete == true && val.attribute_value_ID) {
            await AttributeValues.destroy({
              where: { attribute_value_ID: val.attribute_value_ID },
              transaction,
            });
            continue;
          }

          if (val.attribute_value_ID) {
            await AttributeValues.update(
              { value: val.value },
              {
                where: { attribute_value_ID: val.attribute_value_ID },
                transaction,
              }
            );
            continue;
          }

          await AttributeValues.create(
            {
              value: val.value,
              attributeID,
            },
            { transaction }
          );
        }
      }

      const attributewithValues = await Attribute.findByPk(
        attribute.attributeID,
        {
          include: [
            {
              model: AttributeValues,
              as: "attributeValues",
              attributes: ["attribute_value_ID", "value"],
            },
          ],
          transaction,
        }
      );
      await transaction.commit();
      return attributewithValues;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
  deleteAttribute: async (attributeID) => {
    const transaction = await sequelize.transaction();
    try {
      const attribute = await Attribute.findByPk(attributeID);
      if (!attribute) throw new Error("Attribute not Found");
      console.log(attribute);

      await AttributeValues.destroy({
        where: { attributeID },
        transaction,
      });

      await attribute.destroy({
        where: { attributeID },
        transaction,
      });
      await transaction.commit();
      return;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};
